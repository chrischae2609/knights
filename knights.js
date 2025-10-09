 

function knightMoves(start, end) {
    const rows = 8;
    const cols = 8;

    const dirRow = [-2, -1, +1, +2, +2, +1, -1, -2];
    const dirCol = [+1, +2, +2, +1, -1, -2, -2, -1]; 

    const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
    const queue = [];

    const prev = {};

    const startKey = `${start[0]}, ${start[1]}`;
    const endKey = `${end[0]}, ${end[1]}`;

    queue.push(start);

    visited[start[0]][start[1]] = true;
    prev[startKey] = null;

    while (queue.length > 0) {
        const [row, col] = queue.shift();
        const currentKey = `${row}, ${col}`;
        if (row === end[0] && col === end[1]) {
            const path = [];
            let step = currentKey;
            while (step !== null) {
                const [r, c] = step.split(",").map(Number);
                path.unshift([r, c]);
                step = prev[step];
            }

            console.log("Shortest Path: ", path);
            console.log("Moves Needed: ", path.length - 1);
            return path;
        }

        for (let i = 0; i < 8; i++) {
            const newRow = row + dirRow[i];
            const newCol = col + dirCol[i];

            if (
                newRow >= 0 && newRow < rows &&
                newCol >= 0 && newCol < cols &&
                !visited[newRow][newCol]
            ) {
                visited[newRow][newCol] = true;
                queue.push([newRow, newCol]);
                prev[`${newRow}, ${newCol}`] = currentKey;
            }
        }
    }
    return [];
}


knightMoves([0, 0], [3, 3]);
knightMoves([3, 3], [0, 0]);
knightMoves([0, 0], [7, 7]);
knightMoves([3, 3], [4, 3]);