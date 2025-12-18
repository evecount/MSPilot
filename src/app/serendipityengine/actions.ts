'use server';

import { promises as fs } from 'fs';
import path from 'path';
import type { AlgorithmicSolution } from '@/lib/types';

const solutionsFilePath = path.join(process.cwd(), 'src', 'lib', 'algorithmic-solutions.json');
const solutionsDirPath = path.dirname(solutionsFilePath);

async function getSolutions(): Promise<AlgorithmicSolution[]> {
    try {
        await fs.access(solutionsFilePath);
        const data = await fs.readFile(solutionsFilePath, 'utf-8');
        if (!data) {
            return [];
        }
        return JSON.parse(data);
    } catch (error) {
        // If the file doesn't exist or is empty, return an empty array.
        return [];
    }
}

export async function saveAlgorithm(newSolution: AlgorithmicSolution): Promise<{ success: boolean; message?: string; solutions?: AlgorithmicSolution[] }> {
    try {
        // Ensure the directory exists before writing the file.
        await fs.mkdir(solutionsDirPath, { recursive: true });

        const solutions = await getSolutions();
        
        // Avoid adding duplicates by checking for an existing ID
        const existingIndex = solutions.findIndex(sol => sol.id === newSolution.id);
        if (existingIndex !== -1) {
            solutions[existingIndex] = newSolution; // Update existing
        } else {
            solutions.unshift(newSolution); // Add new to the top
        }

        await fs.writeFile(solutionsFilePath, JSON.stringify(solutions, null, 2));

        return { success: true, solutions };
    } catch (error: any) {
        console.error("Failed to save algorithm:", error);
        return { success: false, message: error.message };
    }
}
