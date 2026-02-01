export interface ApiResponseType {
  success: boolean;
  message: string;
  data?: any;
  errors?: any;
}

export default class ApiResponse {
  static success(message: string, data: any = null): ApiResponseType {
    return { success: true, message, data };
  }

  static fail(message: string, errors: any = null): ApiResponseType {
    return { success: false, message, errors };
  }
}