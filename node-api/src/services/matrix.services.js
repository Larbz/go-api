export class MatrixServices {
  #Q;
  #R;
  constructor() {
    this.#Q = [];
    this.#R = [];
  }

  getStats = (req, res, next) => {
    let maxValue = 0;
    let minValue = 0;
    let average = 0;
    let sum = 0;
    this.#Q = req.body.q;
    this.#R = req.body.r;
    maxValue = this._maxValue();
    minValue = this._minValue();
    ({ sum, average } = this._averageAndTotal());
    let isQDiagonalMatrix = this._isThereDiagonalMatrix(this.#Q);
    let isRDiagonalMatrix = this._isThereDiagonalMatrix(this.#R);
    let rotatedMatrixQ = this._rotateMatrix(this.#Q);
    let rotatedMatrixR = this._rotateMatrix(this.#R);
    res.json({
      data: {
        maxValue,
        minValue,
        average,
        sum,
        isQDiagonalMatrix,
        isRDiagonalMatrix,
        rotatedMatrixQ,
        rotatedMatrixR,
      },
    });
  };

  _maxValue = () => {
    let maxValue = 0.0;
    for (let i = 0; i < this.#Q.length; i++) {
      for (let j = 0; j < this.#Q[i].length; j++) {
        if (this.#Q[i][j] > maxValue) {
          maxValue = this.#Q[i][j];
        }
      }
    }
    for (let i = 0; i < this.#R.length; i++) {
      for (let j = 0; j < this.#R[i].length; j++) {
        if (this.#R[i][j] > maxValue) {
          maxValue = this.#R[i][j];
        }
      }
    }
    return maxValue;
  };

  _minValue = () => {
    let minValue = 0.0;
    for (let i = 0; i < this.#Q.length; i++) {
      for (let j = 0; j < this.#Q[i].length; j++) {
        if (this.#Q[i][j] < minValue) {
          minValue = this.#Q[i][j];
        }
      }
    }
    for (let i = 0; i < this.#R.length; i++) {
      for (let j = 0; j < this.#R[i].length; j++) {
        if (this.#R[i][j] < minValue) {
          minValue = this.#R[i][j];
        }
      }
    }
    return minValue;
  };

  _averageAndTotal = () => {
    let average = 0.0;
    let sum = 0.0;
    for (let i = 0; i < this.#Q.length; i++) {
      for (let j = 0; j < this.#Q[i].length; j++) {
        sum += this.#Q[i][j];
      }
    }
    for (let i = 0; i < this.#R.length; i++) {
      for (let j = 0; j < this.#R[i].length; j++) {
        sum += this.#R[i][j];
      }
    }
    average =
      sum /
      (this.#Q.length * this.#Q[0].length + this.#R.length * this.#R[0].length);
    return { sum, average };
  };

  _isThereDiagonalMatrix = (matrix) => {
    if (
      matrix.length !== matrix[0].length ||
      this.#R.length !== this.#R[0].length
    )
      return false;

    for (let i = 0; i < matrix.length; i++) {
      for (let j = 0; j < matrix[i].length; j++) {
        if (i != j) {
          if (matrix[i][j] !== 0) {
            return false;
          }
        }
      }
    }

    return true;
  };

  _rotateMatrix = (matrix) => {
    let rotatedMatrix = [];
    for (let i = 0; i < matrix.length; i++) {
      for (let j = 0; j < matrix[i].length; j++) {
        if (!rotatedMatrix[j]) {
          rotatedMatrix[j] = [];
        }
        rotatedMatrix[j][i] = matrix[i][j];
      }
    }
    return rotatedMatrix;
  };
}
