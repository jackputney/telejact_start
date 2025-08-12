-- CreateTable
CREATE TABLE "AIWorkoutPlan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "splitType" TEXT,
    "targetDate" DATETIME,
    "plan" TEXT NOT NULL,
    "context" TEXT NOT NULL,
    "feedback" TEXT,
    CONSTRAINT "AIWorkoutPlan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "AIWorkoutPlan_userId_createdAt_idx" ON "AIWorkoutPlan"("userId", "createdAt");
