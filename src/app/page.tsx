import { Button, Row } from "antd";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Row justify={"center"}>
        <Button>
          <Link href={"/frontend-react"}>ข้อ 1</Link>
        </Button>

        <Button>
          <Link href={"/spa"}>ข้อ 2</Link>
        </Button>
      </Row>
    </>
  );
}
