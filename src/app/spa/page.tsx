"use client";

import MyForm from "@/components/Form";
import styles from "./page.module.scss";
import { Button, Col, Layout, Row, Typography } from "antd";
import LanguageSelect from "@/components/LanguageSelect";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import ListTable from "@/components/ListTable";
import { useEffect, useState } from "react";
import type { FormState } from "@/store/formSlice";
import { v4 as uuidv4 } from "uuid";
import { useDispatch } from "react-redux";
import { resetForm } from "@/store/formSlice";

export default function Page() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [tableData, setTableData] = useState<FormState[]>([]);

  useEffect(() => {
    const stored = JSON.parse(
      localStorage.getItem("forms") || "[]",
    ) as FormState[];
    setTableData(stored);
  }, []);

  const saveToStorage = (next: FormState[]) => {
    setTableData(next);
    localStorage.setItem("forms", JSON.stringify(next));
  };

  const handleSubmitForm = (data: FormState) => {
    const hasId = Boolean(data.id);
    const exists = hasId && tableData.some((item) => item.id === data.id);

    const nextItem: FormState = exists ? data : { ...data, id: uuidv4() };
    const nextList = exists
      ? tableData.map((item) => (item.id === data.id ? nextItem : item))
      : [...tableData, nextItem];

    saveToStorage(nextList);
    dispatch(resetForm());
  };

  const handleDelete = (id: string) => {
    const nextList = tableData.filter((item) => item.id !== id);
    saveToStorage(nextList);

    dispatch(resetForm());
    alert(t("message.deleteSuccess"));
  };

  const handleDeleteMany = (ids: string[]) => {
    const idSet = new Set(ids);
    const nextList = tableData.filter((item) => !idSet.has(item.id));
    saveToStorage(nextList);
    dispatch(resetForm());
  };

  return (
    <Layout className={styles.page}>
      <div className={styles.content}>
        <Row
          justify="space-between"
          align="middle"
          className={styles.headerRow}
        >
          <Col>
            <Typography.Title level={2} className={styles.title}>
              {t("headTitle1")}
            </Typography.Title>
          </Col>
          <Col>
            <LanguageSelect />
            <br />
            <Button>
              <Link href={"/"}>{t("home")}</Link>
            </Button>
          </Col>
        </Row>
        <Row justify="center">
          <Col xs={12} lg={12}>
            <div
              style={{
                border: "2px solid #000",
                borderRadius: "6px",
                padding: "8px",
              }}
            >
              <MyForm onSubmit={handleSubmitForm} />
            </div>
          </Col>
        </Row>
      </div>

      <Row justify={"center"}>
        <Col lg={20} xs={20}>
          <ListTable
            data={tableData}
            onDelete={handleDelete}
            onDeleteMany={handleDeleteMany}
          />
        </Col>
      </Row>
    </Layout>
  );
}
