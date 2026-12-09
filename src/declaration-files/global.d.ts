declare type CallbackFunction = (...args: any[]) => void;

declare type TProvider = {
  actorId: number;
  ownerId: number;
  beneficiaryId: number;
  workerId: number;
  postCycleOffsetEpochs: number;
  sectorsPerF04: number;
  kibPowerPerF04: number;
  afilPrecommit: string;
  afilPledge: string;
  afilVesting: string;
  afilFeeDebt: string;
};

declare type TSector = {
  actorId: number;
  sectorId: number;
  pieceId: number;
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
