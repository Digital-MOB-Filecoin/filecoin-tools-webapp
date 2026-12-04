declare type CallbackFunction = (...args: any[]) => void;

declare type TSector = {
  actorId: number;
  sectorId: number;
  pieceCid: string;
  pieceLog2Size: number;
  lifecycleId: number;
  isAlive: boolean;
  provingState: number;
  isProving: boolean;
  deadlineIdx: number | null;
  scheduledExpiryEpoch: number | null;
  kibPower: number;
  afilPledge: string;
  lifecycleEpoch: number;
};
