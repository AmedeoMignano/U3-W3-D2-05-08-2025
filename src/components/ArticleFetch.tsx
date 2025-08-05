// creo un componente per il fetching degli articoli

import { useEffect, useState } from "react";
import { Alert, Col, Container, Row, Spinner } from "react-bootstrap";
import SingleArticle from "./SingleArticle";
import { Root, Result } from "../types/articlesInterface";

const ArticleFetch = () => {
  // creo le variabili di stato
  const [article, setArticle] = useState<Root | null>(null);
  //   importo come generics Root per lo state di article e faccio union con null
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    getArticle();
  }, []);

  //   creo la funzione per recuperare i dati
  const getArticle = () => {
    fetch("https://api.spaceflightnewsapi.net/v4/articles")
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error("errore nel caricamento dell'API");
        }
      })
      .then((data) => {
        console.log("Ecco gli articoli", data);
        setArticle(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log("errore", err);
        setIsError(true);
        setIsLoading(false);
      });
  };
  return (
    <Container>
      <Row className=" d-flex justify-content-center my-3">
        <Col xs={12} md={6}>
          <h2 className="text-center text-light">Articoli Spaziali!</h2>
        </Col>
      </Row>
      {isLoading && (
        <Row className="justify-content-center">
          <Col xs="auto">
            <Spinner animation="border" variant="info" />
          </Col>
        </Row>
      )}

      <Row className=" d-flex justify-content-center my-1 align-it">
        {isError ? (
          <Col xs={12} md={6}>
            {" "}
            <Alert variant="danger">
              {" "}
              Errore nel caricamento degli articoli
            </Alert>
          </Col>
        ) : (
          <>
            {article?.results.map((a: Result) => {
              return <SingleArticle key={a.id} articleToShow={a} />;
            })}
          </>
        )}
      </Row>
    </Container>
  );
};
export default ArticleFetch;
