-- CreateTable
CREATE TABLE "Anfrage" (
    "id" UUID NOT NULL,
    "erstelltAm" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "gruppe" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "laden" TEXT NOT NULL,
    "ort" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefon" TEXT,
    "mailVersendetAm" TIMESTAMPTZ(3),
    "mailFehler" TEXT,

    CONSTRAINT "Anfrage_pkey" PRIMARY KEY ("id")
);
