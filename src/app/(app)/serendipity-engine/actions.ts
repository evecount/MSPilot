'use server';

import { promises as fs } from 'fs';
import path from 'path';
import type { AlgorithmicSolution } from '@/lib/types';

// Define the path to the JSON file
const solutionsFilePath = path.join(process.cwd(), 'src', 'lib', 'algorithmic-solutions.json');

export async function saveAlgorithm(newSolution: AlgorithmicSolution) {
  try {
    // Read the existing solutions
    let solutions: AlgorithmicSolution[] = [];
    try {
      const data = await fs.readFile(solutionsFilePath, 'utf-8');
      if (data) {
        solutions = JSON.parse(data);
      }
    } catch (error: any) {
      // If the file doesn't exist, start with an empty array. ENOENT is 'Error NO ENTry' or 'Error NO ENTity'
      if (error.code !== 'ENOENT') {
        throw error;
      }
      console.log('Solutions file not found, creating a new one.');
    }

    // Add the new solution to the beginning of the array
    solutions.unshift(newSolution);

    // Write the updated array back to the file
    await fs.writeFile(solutionsFilePath, JSON.stringify(solutions, null, 2));

    console.log('Algorithm saved successfully.');
    return { success: true, message: 'Algorithm saved successfully.' };
  } catch (error) {
    console.error('Failed to save algorithm:', error);
    // This will be caught by the try/catch block in the client component
    throw new Error('Failed to save the algorithm to the file system.');
  }
}
