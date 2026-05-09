-- CreateTable
CREATE TABLE "Conductor" (
    "id" SERIAL NOT NULL,
    "fullName" TEXT NOT NULL,
    "identificacion" TEXT NOT NULL,
    "fecha_nacimiento" TEXT NOT NULL,
    "numero_licencia" TEXT NOT NULL,
    "tipo_licencia" TEXT NOT NULL,
    "fecha_vencimiento_licencia" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "estado" TEXT NOT NULL,
    "vehiculo_asignado" TEXT NOT NULL,
    "contacto_emergencia" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Conductor_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Conductor_identificacion_key" ON "Conductor"("identificacion");

-- CreateIndex
CREATE UNIQUE INDEX "Conductor_numero_licencia_key" ON "Conductor"("numero_licencia");
