CREATE TABLE projetos (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome           VARCHAR(255)   NOT NULL,
    valor          NUMERIC(12, 2) NOT NULL,
    data_inicio    DATE,
    prazo_entrega  DATE,
    prioridade     VARCHAR(20)    NOT NULL,
    status         VARCHAR(30)    NOT NULL,
    observacoes    TEXT,
    cliente_id     UUID           NOT NULL,
    created_at     TIMESTAMP      NOT NULL DEFAULT now(),
    updated_at     TIMESTAMP      NOT NULL DEFAULT now(),

    CONSTRAINT fk_projetos_cliente FOREIGN KEY (cliente_id) REFERENCES clientes (id) ON DELETE CASCADE
);

CREATE INDEX idx_projetos_status     ON projetos (status);
CREATE INDEX idx_projetos_prioridade ON projetos (prioridade);
CREATE INDEX idx_projetos_cliente    ON projetos (cliente_id);
