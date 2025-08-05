import { Button, Card, Col } from "react-bootstrap";
import type { Result } from "../types/articlesInterface";
import { Link } from "react-router";

// creo un'interfaccia per tipizzare le mie props
interface SingleArticleProps {
  articleToShow: Result;
}

const SingleArticle = ({ articleToShow }: SingleArticleProps) => {
  return (
    <Col xs={12} md={6} className=" g-3">
      <Card className="h-100">
        <Card.Img
          variant="top"
          src={articleToShow.image_url}
          className=" img-fluid"
          style={{ height: "500px", objectFit: "cover" }}
        />
        <Card.Body className=" d-flex flex-column justify-content-between">
          <div>
            <Card.Title>{articleToShow.title}</Card.Title>
            <Card.Text>{articleToShow.summary.slice(0, 100)}</Card.Text>
          </div>
          <Link to={`/articles/${articleToShow.id}`}>
            <Button variant="info">Vai all'articolo completo</Button>
          </Link>
        </Card.Body>
      </Card>
    </Col>
  );
};
export default SingleArticle;
