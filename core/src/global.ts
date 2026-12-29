import {
  compareTerm,
  compareTerms,
  compile,
  compileBig,
  Dusa as DusaClient,
  DusaCompileError,
  DusaRuntimeError,
  termToString,
} from './client.js';

export default class Dusa extends DusaClient {
  static termToString = termToString;
  static compareTerm = compareTerm;
  static compareTerms = compareTerms;
  static compile = compile;
  static compileBig = compileBig;
  static DusaCompileError = DusaCompileError;
  static DusaRuntimeError = DusaRuntimeError;
}
