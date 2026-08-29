import { Row, Col } from "react-bootstrap";
import UserCard from "./UserCard";

export default function UserGrid({ users, onSelect }) {
  return (
    <Row className="g-4">
      {users.map((user, index) => (
        <Col key={user.id} xs={12} sm={6} lg={4}>
          <UserCard user={user} index={index} onSelect={onSelect} />
        </Col>
      ))}
    </Row>
  );
}
