
'use server';

import { promises as fs } from 'fs';
import path from 'path';
import type { AlgorithmicSolution } from '@/lib/types';

const solutionsFilePath = path.join(process.cwd(), 'src', 'lib', 'algorithmic-solutions.json');

export async function saveAlgorithm(newSolution: AlgorithmicSolution) {
  try {
    let solutions: AlgorithmicSolution[] = [];
    try {
      const data = await fs.readFile(solutionsFilePath, 'utf-8');
      if (data) {
        solutions = JSON.parse(data);
      }
    } catch (error: any) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
      console.log('Solutions file not found, creating a new one.');
    }

    solutions.unshift(newSolution);

    await fs.writeFile(solutionsFilePath, JSON.stringify(solutions, null, 2));

    console.log('Algorithm saved successfully.');
    return { success: true, message: 'Algorithm saved successfully.', solution: newSolution };
  } catch (error) {
    console.error('Failed to save algorithm:', error);
    throw new Error('Failed to save the algorithm to the file system.');
  }
}

    