import { createContext } from "react";
import { ICallbackFunction, IPaginateData, IRole } from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";
import { Api } from "services";

type RoleListQuery = {
  havePagination?: boolean;
  page?: number;
  pageSize?: number;
  userType?: string;
  vendorID?: string;
  isTemplate?: boolean;
  includeUserCount?: boolean;
  search?: string;
};

export const RoleContext = createContext<{
  isLoading: boolean;
  lists?: IPaginateData<IRole>;
  details?: IRole;
  isDetailsLoading: boolean;
  editHandler(
    payload: Partial<IRole> & Record<string, unknown>,
    cb?: ICallbackFunction
  ): Promise<void>;
  getDetailsHandler(id: string): Promise<void>;
  getListHandler(query?: RoleListQuery): Promise<void>;
  toggleVisibility(id: string, visibilityStatus: string, cb?: ICallbackFunction): Promise<void>;
  publishTemplateHandler(role: IRole, cb?: ICallbackFunction): Promise<void>;
  unpublishTemplateHandler(role: IRole, cb?: ICallbackFunction): Promise<void>;
  deleteHandler(
    id: string,
    cb?: ICallbackFunction,
    options?: { deleteTemplateClones?: boolean }
  ): Promise<void>;
}>({
  isLoading: false,
  lists: undefined,
  details: undefined,
  isDetailsLoading: false,
  async editHandler(payload, cb) {},
  async getDetailsHandler(id) {},
  async getListHandler(query) {},
  async toggleVisibility(id, visibilityStatus, cb) {},
  async deleteHandler(id, cb, options) {},
  async publishTemplateHandler(role, cb) {},
  async unpublishTemplateHandler(role, cb) {},
});

export default function RoleContextProvider({ children }) {
  const {
    isLoading,
    isDetailsLoading,
    getDetailsHandler,
    details,
    getListHandler,
    lists,
    editHandler,
    toggleVisibilityHandler,
    saveHandler,
    deleteHandler,
  } = useContextData();
  const { putApi } = Api();

  const handlers = {
    async getListHandler(query?: RoleListQuery) {
      return getListHandler(ApiUrl.role.get_lists, query);
    },
    async getDetailsHandler(id: string) {
      return getDetailsHandler(ApiUrl.role.get_details(id));
    },
    async editHandler(payload: Partial<IRole> & Record<string, unknown>, cb?: ICallbackFunction) {
      if (payload?._id) {
        return editHandler(ApiUrl.role.put_update, payload, cb);
      }
      return saveHandler(ApiUrl.role.post_save, payload, cb);
    },
    async toggleVisibility(id: string, visibilityStatus: string, cb?: ICallbackFunction) {
      return toggleVisibilityHandler(ApiUrl.role.put_toggleVisibility(id, visibilityStatus), cb);
    },
    async deleteHandler(
      id: string,
      cb?: ICallbackFunction,
      options?: { deleteTemplateClones?: boolean }
    ) {
      const query = options?.deleteTemplateClones ? "?deleteTemplateClones=true" : "";
      return deleteHandler(`${ApiUrl.role.delete_remove(id)}${query}`, cb);
    },
    async publishTemplateHandler(role: IRole, cb?: ICallbackFunction) {
      const payload = {
        _id: role._id,
        name: role.name,
        description: role.description,
        privileges: role.privileges,
        isTemplate: true,
        isAssignableToNewVendors: role.isAssignableToNewVendors || false,
        isPublishedToVendors: true,
        userType: role.userType,
      };
      try {
        const res = await putApi(ApiUrl.role.put_update, payload);
        await cb?.onSuccess?.(res?.data);
      } catch (error: any) {
        await cb?.onError?.(error);
      }
    },
    async unpublishTemplateHandler(role: IRole, cb?: ICallbackFunction) {
      return editHandler(
        ApiUrl.role.put_update,
        {
          _id: role._id,
          name: role.name,
          description: role.description,
          privileges: role.privileges,
          isTemplate: true,
          isAssignableToNewVendors: role.isAssignableToNewVendors || false,
          isPublishedToVendors: false,
          userType: role.userType,
        },
        cb
      );
    },
  };

  return (
    <RoleContext.Provider
      value={{
        isDetailsLoading,
        isLoading,
        lists,
        details,
        ...handlers,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
}
