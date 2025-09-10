import axios from "axios";
import tokenManager from "@/commons/utils/token";
import environment from "@/commons/utils/environment";
import { notifyError } from "@/commons/utils/toaster";

import listAccount from "../data/list-account.json";

const getListAccount = async (params = {}) => {
	const { getToken } = tokenManager();
	const token = getToken();
	let paramsGet = Object.assign(params, {token});

	try {
		const response = await axios.get(`${environment.rootApi}/call/account/list`, {
			params: paramsGet,
			headers: {
				Authorization: token,
			},
   		});
    	return response;
	} catch (error) {
		console.error("API failed, falling back to local JSON:", error);
		notifyError("API failed, showing local account data instead.");
		return { data: listAccount };
	}
	/*
	return axios.get(`${environment.rootApi}/call/account/list`, {
		params: paramsGet,		
		headers: {
			'Authorization': token,
		}
	}).catch((error) => {
		console.error(error);
		notifyError(error);
	})*/
} 

export default getListAccount
