export interface BaseResponse<T> {
	ok: boolean;
	userDisplayable: boolean;
	error: boolean;
	data: T;
	message: string;
}
