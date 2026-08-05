CREATE TABLE notas (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    texto      TEXT      NOT NULL,
    cliente_id UUID      NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT now(),
    updated_at TIMESTAMP NOT NULL DEFAULT now(),

    CONSTRAINT fk_notas_cliente FOREIGN KEY (cliente_id) REFERENCES clientes (id) ON DELETE CASCADE
);

CREATE INDEX idx_notas_cliente ON notas (cliente_id);
