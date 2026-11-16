import { axiosApi } from "@/configs/api";
import { ApiResponseData } from "@/types/response";

// Sinov muddatidagi o'quvchiga ochiladigan tarif
export type DefaultTariff = "start" | "start_pro";

export const DEFAULT_TARIFF_OPTIONS: { value: DefaultTariff; label: string }[] = [
  { value: "start", label: "Start" },
  { value: "start_pro", label: "Start Pro" },
];

export type SubscriptionSettingData = {
  id: number;
  free_trial_days: number;
  default_tariff: DefaultTariff;
};

export type SubscriptionSettingFormData = {
  free_trial_days: number;
  default_tariff: DefaultTariff;
};

export const getSubscriptionSetting = () =>
  axiosApi.get<SubscriptionSettingData[]>(
    "/payments/superadmin/subscription-setting/",
  );

export const postSubscriptionSetting = (data: SubscriptionSettingFormData) =>
  axiosApi.post<ApiResponseData<SubscriptionSettingData>>(
    `/payments/superadmin/subscription-setting/`,
    data,
  );

export const putSubscriptionSetting = (
  id: number,
  data: SubscriptionSettingFormData,
) =>
  axiosApi.put<ApiResponseData<SubscriptionSettingData>>(
    `/payments/superadmin/subscription-setting/${id}/`,
    data,
  );

export const deleteSubscriptionSetting = (id: number) =>
  axiosApi.delete<ApiResponseData<SubscriptionSettingData>>(
    `/payments/superadmin/subscription-setting/${id}/`,
  );
