
'use server';

import { promises as fs } from 'fs';
import path from 'path';
import type { AlgorithmicSolution } from '@/lib/types';

const solutionsFilePath = path.join(process.cwd(), 'src', 'lib', 'algorithmic-solutions.json');

async function getSolutions(): Promise<AlgorithmicSolution[]> {
  try {
    const data = await fs.readFile(solutionsFilePath, 'utf-8');
    if (data) {
      return JSON.parse(data);
    }
    return [];
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      return []; // File doesn't exist yet, return empty array
    }
    console.error('Failed to read solutions file:', error);
    throw new Error('Failed to read solutions file.');
  }
}

export async function saveAlgorithm(newSolution: AlgorithmicSolution) {
  try {
    let solutions = await getSolutions();
    
    // Check for duplicates before adding
    const isDuplicate = solutions.some(s => s.id === newSolution.id);
    if (!isDuplicate) {
        solutions.unshift(newSolution);
        await fs.writeFile(solutionsFilePath, JSON.stringify(solutions, null, 2));
    }

    console.log('Algorithm saved successfully.');
    // Return the new solution specifically so the client knows what to display
    return { success: true, message: 'Algorithm saved successfully.', solution: newSolution };
  } catch (error) {
    console.error('Failed to save algorithm:', error);
    const message = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, message: `Failed to save the algorithm: ${message}` };
  }
}

    