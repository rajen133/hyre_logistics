import Api from "../Api";

import axios from "axios";
import MockAdapter from "axios-mock-adapter";

const mockAxios = new MockAdapter(axios);

const api = Api();

describe("Api", () => {
  beforeEach(() => {
    mockAxios.reset();
  });
  describe("get", () => {
    it("should returns response data on success", async function () {
      const resData = {
        id: 1,
        name: "John",
      };

      mockAxios.onGet("/data").reply(200, resData);
      const response = await api.getApi("/data");
      expect(response).toEqual(resData);
    });
    it("should throws an error on failure", async function () {
      mockAxios.onGet("/data").reply(404);
      try {
        await api.getApi("/data");
      } catch (err) {
        expect(err?.message).toBe("Routes not found");
      }
    });
  });
  describe("getBlobRes", () => {
    it("getBlobResApi returns response data as Blob on success", async () => {
      const responseData = new Blob(["This is a test blob"], {
        type: "text/plain",
      });
      const requestBody = { id: 1 };
      mockAxios
        .onGet("/data", { params: requestBody, responseType: "blob" })
        .reply(200, responseData);

      const response = await api.getBlobResApi("/data", requestBody);

      // Compare the response data as Blob type
      expect(response instanceof Blob).toBe(true);
    });

    it("getBlobResApi throws an error on failure", async () => {
      const requestBody = { id: 1 };
      mockAxios
        .onGet("/data", { params: requestBody, responseType: "blob" })
        .reply(404);

      await expect(
        api.getBlobResApi("/data", requestBody)
      ).rejects.toThrowError("Routes not found");
    });
  });
  describe("post", () => {
    it("postApi returns response data on success", async () => {
      const responseData = { message: "Item added successfully" };
      const requestBody = { id: 1 };
      mockAxios.onPost("/data").reply(200, responseData);

      const response = await api.postApi("/data", requestBody);

      expect(response).toEqual(responseData);
    });

    it("postApi throws an error on failure", async () => {
      const requestBody = { id: 1 };
      mockAxios.onPost("/data", { data: requestBody }).reply(404);

      await expect(api.postApi("/data", requestBody)).rejects.toThrowError(
        "Routes not found"
      );
    });
  });
  describe("put", () => {
    it("putApi returns response data on success", async () => {
      const responseData = { message: "Item updated successfully" };
      const requestBody = { id: 1 };
      mockAxios.onPut("/data").reply(200, responseData);

      const response = await api.putApi("/data", requestBody);

      expect(response).toEqual(responseData);
    });

    it("putApi throws an error on failure", async () => {
      const requestBody = { id: 1 };
      mockAxios.onPut("/data", { data: requestBody }).reply(404);

      await expect(api.putApi("/data", requestBody)).rejects.toThrowError(
        "Routes not found"
      );
    });
  });
  describe("delete", () => {
    it("deleteApi returns response data on success", async () => {
      const responseData = { message: "Item deleted successfully" };
      const requestBody = { id: 1 };
      mockAxios
        .onDelete("/data", { data: requestBody })
        .reply(200, responseData);

      const response = await api.deleteApi("/data", requestBody);

      expect(response).toEqual(responseData);
    });

    it("deleteApi throws an error on failure", async () => {
      const requestBody = { id: 1 };
      mockAxios.onDelete("/data", { data: requestBody }).reply(404);

      await expect(api.deleteApi("/data", requestBody)).rejects.toThrowError(
        "Routes not found"
      );
    });
  });
  describe("postFormApi", () => {
    it("postFormApi returns response data on success", async () => {
      const responseData = { message: "Form data submitted successfully" };
      const formData = new FormData();
      formData.append("name", "John");
      formData.append("age", "30");
      mockAxios.onPost("/data", formData).reply(200, responseData);
      const response = await api.postFormApi("/data", formData);
      expect(response).toEqual(responseData);
    });
    it("postFormApi throws an error on failure", async () => {
      const responseData = { message: "Form data submitted successfully" };
      const formData = new FormData();
      formData.append("name", "John");
      formData.append("age", "30");
      mockAxios.onPost("/data", formData).reply(404, responseData);
      await expect(api.postFormApi("/data", formData)).rejects.toThrowError(
        responseData.message
      );
    });
  });

  describe("Handler error", () => {
    it("throws the error's response data when available", () => {
      const error = {
        response: {
          data: "Error response data",
          status: 500,
        },
      };
      expect(() => {
        throw api.utils.handleError(error);
      }).toThrowError("Error response data");
    });
    it("throws the original error when response data is not available", () => {
      const error = {
        response: {
          message: "Something went wrong",
          status: 500,
        },
      };

      expect(() => {
        throw api.utils.handleError(error);
      }).toThrow();
    });
    it(" throw an error on status 401", async function () {
      const error = {
        response: {
          data: {
            message: "Error response data",
          },
          status: 401,
        },
      };
      expect(() => {
        throw api.utils.handleError(error);
      }).toThrowError("Error response data");
    });
    it(" throw an error on status 404", async function () {
      const error = {
        response: {
          status: 404,
        },
      };
      expect(() => {
        throw api.utils.handleError(error);
      }).toThrowError("Routes not found");
    });
  });
  describe("Handler success", () => {
    it("send response  when available status not 200", () => {
      const response = {
        data: "Error response data",
        status: 500,
      };
      expect(api.utils.handleSuccess(response)).toBe(response);
    });
  });
});
