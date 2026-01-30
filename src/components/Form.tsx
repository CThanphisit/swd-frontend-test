"use client";

import {
  Form,
  Input,
  Button,
  Row,
  Col,
  Select,
  DatePicker,
  Radio,
  Space,
} from "antd";
import {
  FormState,
  resetForm,
  updateCitizenId,
  updateField,
} from "@/store/formSlice";
import { useTranslation } from "react-i18next";
import React from "react";
import dayjs from "dayjs";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

const { Option } = Select;

type MyFormProps = {
  onSubmit: (data: FormState) => void;
};

export default function MyForm({ onSubmit }: MyFormProps) {
  const { t } = useTranslation();
  void t;
  const dispatch = useDispatch();
  const formState = useSelector((state: RootState) => state.form);

  const handleReset = () => {
    dispatch(resetForm());
  };

  const handleSubmit = () => {
    onSubmit(formState);
    alert(t("message.saveSuccess"));
  };

  const countryOptions = [
    {
      value: "+66",
      label: (
        <Space>
          <img
            src="https://flagcdn.com/w20/th.png"
            alt="Thailand"
            style={{ width: 20, verticalAlign: "middle" }}
          />
          +66
        </Space>
      ),
    },
    {
      value: "+1",
      label: (
        <Space>
          <img
            src="https://flagcdn.com/w20/us.png"
            alt="USA"
            style={{ width: 20, verticalAlign: "middle" }}
          />
          +1
        </Space>
      ),
    },
  ];

  const CITIZEN_ID_LENGTHS = [1, 4, 5, 2, 1];

  return (
    <div>
      <Form layout="horizontal" size="large">
        <Row gutter={8}>
          <Col xs={24} sm={6}>
            <Form.Item label={t("form.title")} required>
              <Select
                placeholder={t("placeholder.title")}
                value={formState.title}
                onChange={(value) =>
                  dispatch(updateField({ key: "title", value }))
                }
                options={[
                  { label: "Mr.", value: "Mr." },
                  { label: "Ms.", value: "Ms." },
                  { label: "Mrs.", value: "Mrs." },
                ]}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={9}>
            <Form.Item label={t("form.firstname")} required>
              <Input
                value={formState.firstname}
                onChange={(e) =>
                  dispatch(
                    updateField({
                      key: "firstname",
                      value: e.target.value,
                    }),
                  )
                }
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={9}>
            <Form.Item label={t("form.lastname")} required>
              <Input
                value={formState.lastname}
                onChange={(e) =>
                  dispatch(
                    updateField({
                      key: "lastname",
                      value: e.target.value,
                    }),
                  )
                }
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={8}>
          <Col xs={8} sm={8}>
            <Form.Item label={t("form.birthday")} required>
              <DatePicker
                placeholder={t("placeholder.birthday")}
                value={formState.birthday ? dayjs(formState.birthday) : null}
                onChange={(date) =>
                  dispatch(
                    updateField({
                      key: "birthday",
                      value: date ? date.toISOString() : "",
                    }),
                  )
                }
              />
            </Form.Item>
          </Col>
          <Col xs={12} sm={12}>
            <Form.Item label={t("form.nationality")} required>
              <Select
                placeholder={t("placeholder.select")}
                value={formState.nationality}
                onChange={(value) =>
                  dispatch(
                    updateField({
                      key: "nationality",
                      value,
                    }),
                  )
                }
              >
                <Option value="Thai">Thai</Option>
                <Option value="French">French</Option>
                <Option value="American">American</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24}>
            <Form.Item label={t("form.citizenId")}>
              <Space.Compact style={{ width: "100%" }}>
                {formState.citizenId.map((value: string, index: number) => (
                  <React.Fragment key={index}>
                    <Input
                      value={value}
                      maxLength={CITIZEN_ID_LENGTHS[index]}
                      inputMode="numeric"
                      onChange={(e) => {
                        const onlyNumber = e.target.value.replace(/\D/g, "");
                        dispatch(
                          updateCitizenId({
                            index,
                            value: onlyNumber,
                          }),
                        );
                      }}
                      style={{
                        flex: index === 2 ? 2 : 1,
                        textAlign: "center",
                      }}
                    />
                    {index < 4 && (
                      <span style={{ lineHeight: "40px", margin: "0 4px" }}>
                        -
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </Space.Compact>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24}>
            <Form.Item label={t("form.gender")} required>
              <Radio.Group
                value={formState.gender}
                onChange={(e) =>
                  dispatch(
                    updateField({
                      key: "gender",
                      value: e.target.value,
                    }),
                  )
                }
              >
                <Radio value="Male">{t("form.male")}</Radio>
                <Radio value="Female">{t("form.female")}</Radio>
                <Radio value="Unisex">{t("form.unisex")}</Radio>
              </Radio.Group>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={18} sm={18}>
            <Form.Item
              label={t("form.mobilePhone")}
              required
              rules={[{ max: 10 }]}
            >
              <div style={{ display: "flex" }}>
                <Select
                  style={{ width: 350 }}
                  value={formState.mobileCountryCode}
                  options={countryOptions}
                  optionLabelProp="label"
                  onChange={(value) =>
                    dispatch(
                      updateField({
                        key: "mobileCountryCode",
                        value,
                      }),
                    )
                  }
                />
                <span style={{ lineHeight: "40px", margin: "0 1rem 0 1rem" }}>
                  -
                </span>
                <Input
                  value={formState.mobilePhone}
                  onChange={(e) =>
                    dispatch(
                      updateField({
                        key: "mobilePhone",
                        value: e.target.value,
                      }),
                    )
                  }
                />
              </div>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item label={t("form.passportNo")}>
              <Input
                value={formState.passportNo}
                onChange={(e) =>
                  dispatch(
                    updateField({
                      key: "passportNo",
                      value: e.target.value,
                    }),
                  )
                }
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item label={t("form.expectedSalary")} required>
              <Input
                value={formState.expectedSalary}
                onChange={(e) =>
                  dispatch(
                    updateField({
                      key: "expectedSalary",
                      value: e.target.value,
                    }),
                  )
                }
              />
            </Form.Item>
          </Col>
          <Col>
            <Button size="large" onClick={handleReset}>
              {t("reset")}
            </Button>
          </Col>
          <Col>
            <Button size="large" onClick={handleSubmit}>
              {t("submit")}
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
