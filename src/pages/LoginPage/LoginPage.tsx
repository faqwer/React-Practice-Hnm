import type { Dispatch, FormEvent, SetStateAction } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router";

type LoginPageProps = {
  setAthenticate: Dispatch<SetStateAction<boolean>>;
};

const LoginPage = ({ setAthenticate }: LoginPageProps) => {
  const navigate = useNavigate();
  const loginUser = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAthenticate(true);
    navigate("/");
  };
  return (
    <Container>
      <Form onSubmit={loginUser}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email" />
          <Form.Text className="text-muted">
            We'll never share your email with anyone else.
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formBasicCheckbox">
          <Form.Check type="checkbox" label="Check me out" />
        </Form.Group>
        <Button variant="danger" type="submit">
          로그인
        </Button>
      </Form>
    </Container>
  );
};

export default LoginPage;
