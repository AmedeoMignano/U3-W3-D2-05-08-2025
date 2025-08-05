// ora creo il tsx per il dettaglio degli articoli.
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Spinner, Row, Col, Alert } from "react-bootstrap";
import { Result } from "../types/articlesInterface";

const ArticleDetails = () => {
  const { id } = useParams();
  // creo le variabili di stato
  const [article, setArticle] = useState<Result | null>(null);
  //   importo come generics Result per lo state di article e faccio union con null
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    getArticleDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  //   creo la funzione fetch per l'article che sarà vincolata al parametro ricevuto dall'id
  //   cliccando su mostra articolo
  const getArticleDetail = () => {
    fetch(`https://api.spaceflightnewsapi.net/v4/articles/${id}`)
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error("errore nel caricamento dell'API");
        }
      })
      .then((data: Result) => {
        console.log("Ecco l'articolo selezionato", data);
        setArticle(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log("errore", err);
        setIsError(true);
        setIsLoading(false);
      });
  };
  if (isLoading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }
  if (isError) {
    return (
      <Container className="text-center mt-5">
        <Alert variant="danger">Errore nel caricamento dell'articolo</Alert>
      </Container>
    );
  }
  return (
    <Container className="my-4">
      <Row>
        <Col>
          <h1 className="text-white">{article!.title}</h1>
          <p className="text-white">
            <strong className="text-white">Pubblicato il:</strong>{" "}
            {new Date(article!.published_at).toLocaleDateString()}
          </p>
          <img
            src={article!.image_url}
            alt={article!.title}
            className="img-fluid my-3"
          />
          <p className="text-white">{article!.summary}</p>
          <p>
            <strong>Fonte:</strong>{" "}
            <a href={article!.url} target="_blank" rel="noopener noreferrer">
              {article!.news_site}
            </a>
          </p>
        </Col>
      </Row>
    </Container>
  );
};
export default ArticleDetails;
