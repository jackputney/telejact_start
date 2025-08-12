-- CreateTable
CREATE TABLE "CardioSession" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "type" TEXT NOT NULL,
    "distanceKm" REAL,
    "durationMin" REAL NOT NULL,
    "avgHr" INTEGER,
    "rpe" REAL,
    "notes" TEXT,
    CONSTRAINT "CardioSession_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "CardioSession_userId_date_idx" ON "CardioSession"("userId", "date");
