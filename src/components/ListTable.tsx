"use client";

import React, { useEffect, useState } from "react";
import { Button, Checkbox, Space, Table } from "antd";
import type { TablePaginationConfig, TableProps } from "antd";
import type { CheckboxChangeEvent } from "antd/es/checkbox";
import { FormState, setForm } from "@/store/formSlice";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";

type ListTableProps = {
  data: FormState[];
  onDelete: (id: string) => void;
  onDeleteMany: (ids: string[]) => void;
};

export default function ListTable({
  data,
  onDelete,
  onDeleteMany,
}: ListTableProps) {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [pagination, setPagination] = useState<TablePaginationConfig>({
    current: 1,
    pageSize: 3,
  });
  const [currentPageData, setCurrentPageData] = useState<FormState[]>([]);

  useEffect(() => {
    const current = pagination.current ?? 1;
    const pageSize = pagination.pageSize ?? 3;
    const start = (current - 1) * pageSize;
    const end = start + pageSize;
    setCurrentPageData(data.slice(start, end));
  }, [data, pagination]);

  const columns: TableProps<FormState>["columns"] = [
    {
      title: t("table.name"),
      dataIndex: "name",
      key: "name",
      sorter: (a, b) =>
        `${a.firstname} ${a.lastname}`.localeCompare(
          `${b.firstname} ${b.lastname}`,
        ),
      render: (_, data) => (
        <span>
          {data.firstname} {data.lastname}
        </span>
      ),
    },
    {
      title: t("table.gender"),
      dataIndex: "gender",
      key: "gender",
      sorter: (a, b) => (a.gender ?? "").localeCompare(b.gender ?? ""),
      render: (_, data) => <span>{t(`table.gender_${data.gender}`)}</span>,
    },
    {
      title: t("table.mobilePhone"),
      key: "mobilePhone",
      sorter: (a, b) =>
        `${a.mobileCountryCode}${a.mobilePhone}`.localeCompare(
          `${b.mobileCountryCode}${b.mobilePhone}`,
        ),
      render: (data) => (
        <span>
          {data.mobileCountryCode}
          {data.mobilePhone}
        </span>
      ),
    },
    {
      title: t("table.nationality"),
      key: "nationality",
      dataIndex: "nationality",
      sorter: (a, b) =>
        (a.nationality ?? "").localeCompare(b.nationality ?? ""),
      render: (_, data) => (
        <>
          <span>{t(`table.nationality_${data.nationality}`)}</span>
        </>
      ),
    },
    {
      title: t("table.manage"),
      key: "manage",
      render: (_, record) => {
        return (
          <Space size="middle">
            <Button
              color="default"
              variant="link"
              onClick={() => {
                dispatch(setForm(record));
              }}
            >
              {t("table.edit")}
            </Button>
            <Button
              color="default"
              variant="link"
              onClick={() => {
                onDelete(record.id);
              }}
            >
              {t("table.delete")}
            </Button>
          </Space>
        );
      },
    },
  ];

  const rowSelection: TableProps<FormState>["rowSelection"] = {
    selectedRowKeys,
    onChange: (keys) => {
      setSelectedRowKeys(keys);
    },
  };

  const handleTableChange: TableProps<FormState>["onChange"] = (
    pag,
    filters,
    sorter,
    extra,
  ) => {
    setPagination(pag as TablePaginationConfig);
    if (extra.currentDataSource) {
      setCurrentPageData(extra.currentDataSource as FormState[]);
    }
  };

  const handleSelectAllCurrentPage = (e: CheckboxChangeEvent) => {
    const pageKeys = currentPageData.map((item) => item.id);

    if (e.target.checked) {
      setSelectedRowKeys(pageKeys);
    } else {
      const pageKeySet = new Set(pageKeys);
      setSelectedRowKeys((prev) =>
        prev.filter((key) => !pageKeySet.has(key as string)),
      );
    }
  };

  const handleDeleteSelected = () => {
    onDeleteMany(selectedRowKeys as string[]);
    setSelectedRowKeys([]);
    alert(t("message.deleteSuccess"));
  };

  const allOnPageSelected =
    currentPageData.length > 0 &&
    currentPageData.every((item) => selectedRowKeys.includes(item.id));

  const someOnPageSelected =
    currentPageData.some((item) => selectedRowKeys.includes(item.id)) &&
    !allOnPageSelected;

  return (
    <div>
      <Space style={{ marginBottom: 8 }}>
        <Checkbox
          checked={allOnPageSelected}
          indeterminate={someOnPageSelected}
          onChange={handleSelectAllCurrentPage}
        >
          {t("table.selectAll")}
        </Checkbox>
        <Button onClick={handleDeleteSelected}>{t("table.delete")}</Button>
      </Space>
      <Table<FormState>
        rowKey="id"
        columns={columns}
        dataSource={data}
        rowSelection={rowSelection}
        pagination={{
          ...pagination,
          position: ["topRight"],
        }}
        onChange={handleTableChange}
      />
    </div>
  );
}
