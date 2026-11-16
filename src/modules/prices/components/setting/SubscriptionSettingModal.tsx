import { Form, InputNumber, Modal, Select } from "antd";
import { useTranslation } from "react-i18next";
import { DEFAULT_TARIFF_OPTIONS } from "../../services/setting";

interface Props {
  open: boolean;
  form: any;
  onClose: () => void;
  onSubmit: (values: any) => void;
  initialValues?: any;
}

const SubscriptionSettingModal = ({
  open,
  form,
  onClose,
  onSubmit,
  initialValues,
}: Props) => {
  const { t } = useTranslation();

  return (
    <Modal
      open={open}
      title={initialValues ? t("uploadSettings.edit") : t("create")}
      onCancel={onClose}
      okText={t("save")}
      cancelText={t("cancel")}
      onOk={() => form.submit()}
    >
      <Form
        form={form}
        initialValues={initialValues ?? { default_tariff: "start_pro" }}
        onFinish={onSubmit}
        layout="vertical"
      >
        <Form.Item
          name="free_trial_days"
          label={t("subscription.freeTrialDays")}
          rules={[{ required: true, message: t("required") }]}
        >
          <InputNumber min={0} style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item
          name="default_tariff"
          label={t("subscription.defaultTariff", "Sinov muddatidagi tarif")}
          rules={[{ required: true, message: t("required") }]}
        >
          <Select options={DEFAULT_TARIFF_OPTIONS} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default SubscriptionSettingModal;
