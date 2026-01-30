"use client";

import React, { useState } from "react";
import { Typography, Layout, Row, Col, Divider, Button } from "antd";
import styles from "./page.module.scss";
import LanguageSelect from "@/components/LanguageSelect";
import { useTranslation } from "react-i18next";
import Link from "next/link";

export default function Page() {
  const { t } = useTranslation();

  const [shapes, setShapes] = useState([
    { id: 1, type: "square" },
    { id: 2, type: "circle" },
    { id: 3, type: "oval" },
    { id: 4, type: "trapezoid" },
    { id: 5, type: "rectangle" },
    { id: 6, type: "parallelogram" },
  ]);

  const [isRowSwapped, setIsRowSwapped] = useState(false);

  const handleMoveShapeLeft = () => {
    setShapes((prev) => {
      if (prev.length <= 1) return prev;
      return [...prev.slice(1), prev[0]];
    });
  };

  const handleMoveShapeRight = () => {
    setShapes((prev) => {
      if (prev.length <= 1) return prev;
      const lastShape = prev[prev.length - 1];
      const restShapes = prev.slice(0, -1);

      return [lastShape, ...restShapes];
    });
  };

  const handleMovePosition = () => {
    setShapes((prev) => {
      const firstHalf = prev.slice(0, 3);
      const secondHalf = prev.slice(3, 6);
      return [...secondHalf, ...firstHalf];
    });
    setIsRowSwapped(!isRowSwapped);
  };

  const handleRandomize = () => {
    setShapes((prev) => {
      const shuffled = [...prev].sort(() => Math.random() - 0.5);
      return shuffled;
    });
  };

  return (
    <Layout className={styles.page}>
      <Layout.Content className={styles.content}>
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
              <Link href={"/"}>Home</Link>
            </Button>
          </Col>
        </Row>

        <Row justify="center">
          <Col xs={20} lg={20}>
            <Row>
              <Col span={24}>
                <Row gutter={[16, 16]} justify="center">
                  <Col xs={6} md={6}>
                    <div className={styles.box} onClick={handleMoveShapeLeft}>
                      <div className={styles.triangleLeft} />
                      <div className={styles.moveText}>{t("moveShape")}</div>
                    </div>
                  </Col>

                  <Col xs={12} md={12}>
                    <div className={styles.box} onClick={handleMovePosition}>
                      <div className={styles.triangleUp} />
                      <div className={styles.triangleDown} />
                      <div className={styles.moveText}>{t("movePosition")}</div>
                    </div>
                  </Col>

                  <Col xs={6} md={6}>
                    <div className={styles.box} onClick={handleMoveShapeRight}>
                      <div className={styles.triangleRight} />
                      <div className={styles.moveText}>{t("moveShape")}</div>
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>

            <Divider />

            <Row gutter={[16, 32]} justify="center" className={styles.shapeRow}>
              {shapes.map((shape, index) => {
                const columnSpan = 6;

                return (
                  <React.Fragment key={shape.id}>
                    {!isRowSwapped && index === 0 && <Col span={6} />}
                    {isRowSwapped && index === 3 && <Col span={6} />}

                    <Col span={columnSpan}>
                      <div className={styles.box} onClick={handleRandomize}>
                        <div className={styles[shape.type]} />
                      </div>
                    </Col>

                    {!isRowSwapped && index === 5 && <Col span={2} />}
                    {isRowSwapped && index === 2 && <Col span={2} />}
                  </React.Fragment>
                );
              })}
            </Row>
          </Col>
        </Row>
      </Layout.Content>
    </Layout>
  );
}
