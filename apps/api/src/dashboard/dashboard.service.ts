import { DocumentStatus } from '../generated/prisma/enums';
import { prisma } from '../prisma/prisma.service';

export const fetchDashBoardInfo = async (userId: string) => {
  const [documents, documentStats] = await Promise.all([
    prisma.document.findMany({
      where: {
        userId,
      },
      take: 5,
      orderBy: {
        updatedAt: 'desc',
      },
      select: {
        id: true,
        name: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    }),

    prisma.document.groupBy({
      where: { userId },
      by: ['status'],
      _count: {
        _all: true,
      },
    }),
  ]);
  const totalDocsCount = documentStats.reduce(
    (acc, stat) => acc + stat._count._all,
    0,
  );

  const processedDocsCount =
    documentStats.find((item) => item.status === DocumentStatus.PROCESSED)
      ?._count._all ?? 0;

  const processingDocsCount =
    documentStats.find((item) => item.status === DocumentStatus.PROCESSING)
      ?._count._all ?? 0;

  const failedDocsCount =
    documentStats.find((item) => item.status === DocumentStatus.FAILED)?._count
      ._all ?? 0;

  return {
    documents,
    totalDocsCount,
    processedDocsCount,
    processingDocsCount,
    failedDocsCount,
  };
};
