CREATE TABLE clientes (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome       VARCHAR(255) NOT NULL,
    empresa    VARCHAR(255),
    email      VARCHAR(255) NOT NULL,
    telefone   VARCHAR(30),
    created_at TIMESTAMP    NOT NULL DEFAULT now(),
    updated_at TIMESTAMP    NOT NULL DEFAULT now()
);

CREATE INDEX idx_clientes_nome    ON clientes (nome);
CREATE INDEX idx_clientes_empresa ON clientes (empresa);
