import { createAction } from "@reduxjs/toolkit";
import { ApiCallBeganPayload } from "./interface";

export const apiCallBegan = createAction<ApiCallBeganPayload>("api/callBegan");
export const apiCallSuccess = createAction("api/callSuccess");
export const apiCallFailed = createAction("api/callFailed");
