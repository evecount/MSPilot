import { FieldValue } from "firebase/firestore";

export type SummationStep = {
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

// Represents the conversation that led to the solution.
// This is what will be stored in Firestore.
export type Conversation = {
  id: string; // Firestore document ID
  userId: string; // The anonymous user ID
  topic: string; // The Question
  userResponse: string; // The Answer
  timestamp: FieldValue | string; // ISO 8601 format or server timestamp
  synthesizedAlgorithm: SynthesizedAlgorithm; // The resulting Algorithm
};

// This type is used on the client-side for displaying solutions,
// It's a combination of the raw conversation and the source history format that was used before.
export type AlgorithmicSolution = {
  id: string; // Unique ID for the solution instance (timestamp based)
  problemId: number; // The ID of the problem/algorithm
  title: string; // The title of the algorithm
  timestamp: string;
  synthesizedAlgorithm: SynthesizedAlgorithm;
  sourceHistory: any;
};
