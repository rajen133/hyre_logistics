import { createContext, useCallback, useMemo } from "react";
import { ICallbackFunction, IPaginateData, IRole } from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";
import { Api } from "services";

export type RoleListQuery = {
  havePagination?: boolean;
  page?: number;
  pageSize?: number;
  userType?: string;
  vendorID?: string;
  isTemplate?: boolean;
  assignableOnly?: boolean;
  includeUserCount?: boolean;
  search?: string;
};

type RoleMutationPayload = Partial<IRole> & {
  applyToAllVendors?: boolean;
};

export const RoleContext = createContext<{
  isLoading: boolean;
  lists?: IPaginateData<IRole>;
  details?: IRole;
  isDetailsLoading: boolean;
  editHandler(payload: RoleMutationPayload, cb?: ICallbackFunction): Promise<void>;
  getDetailsHandler(id: string): Promise<void>;
  getListHandler(query?: RoleListQuery): Promise<void>;
  toggleVisibility(id: string, visibilityStatus: string, cb?: ICallbackFunction): Promise<void>;
  publishTemplateHandler(role: IRole, cb?: ICallbackFunction): Promise<void>;
  syncTemplateHandler(role: IRole, cb?: ICallbackFunction): Promise<void>;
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
  async syncTemplateHandler(role, cb) {},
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
  const { putApi } = useMemo(() => Api(), []);

  const getRoleListHandler = useCallback(
    async (query?: RoleListQuery) => getListHandler(ApiUrl.role.get_lists, query),
    [getListHandler]
  );
  const getRoleDetailsHandler = useCallback(
    async (id: string) => getDetailsHandler(ApiUrl.role.get_details(id)),
    [getDetailsHandler]
  );
  const editRoleHandler = useCallback(
    async (payload: RoleMutationPayload, cb?: ICallbackFunction) => {
      if (payload?._id) {
        return editHandler(ApiUrl.role.put_update, payload, cb);
      }
      return saveHandler(ApiUrl.role.post_save, payload, cb);
    },
    [editHandler, saveHandler]
  );
  const toggleRoleVisibility = useCallback(
    async (id: string, visibilityStatus: string, cb?: ICallbackFunction) =>
      toggleVisibilityHandler(ApiUrl.role.put_toggleVisibility(id, visibilityStatus), cb),
    [toggleVisibilityHandler]
  );
  const deleteRoleHandler = useCallback(
    async (id: string, cb?: ICallbackFunction, options?: { deleteTemplateClones?: boolean }) => {
      const query = options?.deleteTemplateClones ? "?deleteTemplateClones=true" : "";
      return deleteHandler(`${ApiUrl.role.delete_remove(id)}${query}`, cb);
    },
    [deleteHandler]
  );
  const publishTemplateHandler = useCallback(
    async (role: IRole, cb?: ICallbackFunction) => {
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
    [putApi]
  );
  const unpublishTemplateHandler = useCallback(
    async (role: IRole, cb?: ICallbackFunction) =>
      editHandler(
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
      ),
    [editHandler]
  );
  const syncTemplateHandler = useCallback(
    async (role: IRole, cb?: ICallbackFunction) => {
      try {
        const res = await putApi(ApiUrl.role.put_sync(role._id));
        await cb?.onSuccess?.(res?.data);
      } catch (error: any) {
        await cb?.onError?.(error);
      }
    },
    [putApi]
  );

  const value = useMemo(
    () => ({
      isDetailsLoading,
      isLoading,
      lists,
      details,
      getListHandler: getRoleListHandler,
      getDetailsHandler: getRoleDetailsHandler,
      editHandler: editRoleHandler,
      toggleVisibility: toggleRoleVisibility,
      deleteHandler: deleteRoleHandler,
      publishTemplateHandler,
      syncTemplateHandler,
      unpublishTemplateHandler,
    }),
    [
      details,
      deleteRoleHandler,
      editRoleHandler,
      getRoleDetailsHandler,
      getRoleListHandler,
      isDetailsLoading,
      isLoading,
      lists,
      publishTemplateHandler,
      syncTemplateHandler,
      toggleRoleVisibility,
      unpublishTemplateHandler,
    ]
  );

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}
