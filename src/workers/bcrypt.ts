import { parentPort, workerData } from 'worker_threads';
import bcrypt from 'bcrypt';
import { BcryptOperation } from '@Interface/workers';

async function executeBcryptOperation() {
  try {
    const { operation, password, hash, rounds } = workerData as BcryptOperation;
    
    let result;
    if (operation === 'hash') {
      result = await bcrypt.hash(password, rounds || 14);
    } else if (operation === 'compare' && hash) {
      result = await bcrypt.compare(password, hash);
    } else {
      throw new Error('Invalid bcrypt operation: hash is required for comparison');
    }
    
    parentPort?.postMessage({ success: true, result });
  } catch (error) {
    parentPort?.postMessage({ 
      success: false, 
      error: error instanceof Error ? error.message : String(error)
    });
  }
}

executeBcryptOperation();