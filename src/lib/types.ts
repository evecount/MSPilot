
export type SummationStep = {
  icon: string;
  title: string;
  description: string;
  formula: string;
};

export type SynthesizedAlgorithm = {
  problemId: number;
  title: string;
  description: string;
  summation: SummationStep[];
};

export type AlgorithmicSolution = {
  id: string; // Unique ID for the solution instance
  problemId: number; // The ID of the problem/algorithm
  title: string; // The title of the algorithm
  timestamp: string;
  synthesizedAlgorithm: SynthesizedAlgorithm;
  sourceHistory: any; 
};
