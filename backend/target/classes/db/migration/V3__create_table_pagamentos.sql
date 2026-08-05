CREATE TABLE pagamentos (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    valor            NUMERIC(12, 2) NOT NULL,
    data_pagamento   DATE           NOT NULL,
    forma_pagamento  VARCHAR(20)    NOT NULL,
    projeto_id       UUID           NOT NULL,
    created_at       TIMESTAMP      NOT NULL DEFAULT now(),
    updated_at       TIMESTAMP      NOT NULL DEFAULT now(),

    CONSTRAINT fk_pagamentos_projeto FOREIGN KEY (projeto_id) REFERENCES projetos (id) ON DELETE CASCADE
);

CREATE INDEX idx_pagamentos_projeto ON pagamentos (projeto_id);
