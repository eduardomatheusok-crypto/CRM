CREATE TABLE timeline_events (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    titulo     VARCHAR(255) NOT NULL,
    descricao  TEXT         NOT NULL,
    tipo       VARCHAR(100) NOT NULL,
    cliente_id UUID         NOT NULL,
    created_at TIMESTAMP    NOT NULL DEFAULT now(),
    updated_at TIMESTAMP    NOT NULL DEFAULT now(),

    CONSTRAINT fk_timeline_events_cliente FOREIGN KEY (cliente_id) REFERENCES clientes (id) ON DELETE CASCADE
);

CREATE INDEX idx_timeline_events_cliente ON timeline_events (cliente_id);
