"use client";

import { GameBoard } from "@/components/game-board";
import { useStacks } from "@/hooks/use-stacks";
import { EMPTY_BOARD, Move } from "@/lib/contract";
import { formatStx, parseStx } from "@/lib/stx-utils";
import { useState } from "react";

export default function CreateGame() {
  const { stxBalance, userData, connectWallet, handleCreateGame } = useStacks();

  const [betAmount, setBetAmount] = useState(0);
  // When creating a new game, the initial board is entirely empty
  const [board, setBoard] = useState(EMPTY_BOARD);

  function onCellClick(index: number) {
    // Update the board to be the empty board + the move played by the user
    // Since this is inside 'Create Game', the user's move is the very first move and therefore always an X
    const tempBoard = [...EMPTY_BOARD];
    tempBoard[index] = Move.X;
    setBoard(tempBoard);
  }

  async function onCreateGame() {
    // Find the moveIndex (i.e. the cell) where the user played their move
    const moveIndex = board.findIndex((cell) => cell !== Move.EMPTY);
    const move = Move.X;
    // Trigger the onchain transaction popup
    await handleCreateGame(parseStx(betAmount), moveIndex, move);
  }

  return (
    <section className="flex flex-col items-center py-20">
      <div className="text-center mb-20">
        <h1 className="text-4xl font-bold">Create Game</h1>
        <span className="text-sm text-gray-500">
          Make a bet and play your first move
        </span>
      </div>

      <div className="flex flex-col gap-4 w-[400px]">
        <GameBoard
          board={board}
          onCellClick={onCellClick}
          nextMove={Move.X}
          cellClassName="size-32 text-6xl"
        />

        <div className="flex items-center gap-2 w-full">
          <span className="">Bet: </span>
          <input
            type="number"
            className="w-full rounded bg-gray-800 px-1"
            placeholder="0"
            value={betAmount}
            onChange={(e) => {
              setBetAmount(parseInt(e.target.value));
            }}
          />
          <div
            className="text-xs px-1 py-0.5 cursor-pointer hover:bg-gray-700 bg-gray-600 border border-gray-600 rounded"
            onClick={() => {
              setBetAmount(formatStx(stxBalance));
            }}
          >
            Max
          </div>
        </div>

        {userData ? (
          <button
            type="button"
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={onCreateGame}
          >
            Create Game
          </button>
        ) : (
          <button
            type="button"
            onClick={connectWallet}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Connect Wallet
          </button>
        )}
      </div>
    </section>
  );
}

// "use client";

// import { GameBoard } from "@/components/game-board";
// import { useStacks } from "@/hooks/use-stacks";
// import { EMPTY_BOARD, Move } from "@/lib/contract";
// import { formatStx, parseStx } from "@/lib/stx-utils";
// import { useState } from "react";

// export default function CreateGame() {
//   const { stxBalance, userData, connectWallet, handleCreateGame } = useStacks();

//   const [betAmount, setBetAmount] = useState(0);
//   const [board, setBoard] = useState(EMPTY_BOARD);

//   function onCellClick(index: number) {
//     const tempBoard = [...EMPTY_BOARD];
//     tempBoard[index] = Move.X;
//     setBoard(tempBoard);
//   }

//   // async function onCreateGame() {
//   //   const moveIndex = board.findIndex((cell) => cell !== Move.EMPTY);
//   //   const move = Move.X;

//   //   // Ensure we have a valid number
//   //   const validBetAmount = isNaN(betAmount) ? 0 : betAmount;

//   //   // Trigger the onchain transaction popup
//   //   await handleCreateGame(parseStx(validBetAmount), moveIndex, move);
//   // }

//   async function onCreateGame() {
//   const moveIndex = board.findIndex((cell) => cell !== Move.EMPTY);
//   const move = Move.X;
//   const validBetAmount = isNaN(betAmount) ? 0 : betAmount;
//   const parsedBet = parseStx(validBetAmount);

//   console.log('Creating game with:', {
//     betAmount,
//     validBetAmount,
//     parsedBet,
//     moveIndex,
//     move
//   });

//   await handleCreateGame(parsedBet, moveIndex, move);
// }

//   // Safe conversion for max balance
//   const maxBalance = parseFloat(stxBalance.toString()) || 0;

//   return (
//     <section className="flex flex-col items-center py-20">
//       <div className="text-center mb-20">
//         <h1 className="text-4xl font-bold">Create Game</h1>
//         <span className="text-sm text-gray-500">
//           Make a bet and play your first move
//         </span>
//       </div>

//       <div className="flex flex-col gap-4 w-[400px]">
//         <GameBoard
//           board={board}
//           onCellClick={onCellClick}
//           nextMove={Move.X}
//           cellClassName="size-32 text-6xl"
//         />

//         <div className="flex items-center gap-2 w-full">
//           <span className="">Bet: </span>
//           <input
//             type="number"
//             className="w-full rounded bg-gray-800 px-1"
//             placeholder="0"
//             value={isNaN(betAmount) ? '' : betAmount}
//             onChange={(e) => {
//               const value = parseFloat(e.target.value);
//               setBetAmount(isNaN(value) ? 0 : value);
//             }}
//             min="0"
//             step="0.000001"
//           />
//           <div
//             className="text-xs px-1 py-0.5 cursor-pointer hover:bg-gray-700 bg-gray-600 border border-gray-600 rounded"
//             onClick={() => {
//               setBetAmount(maxBalance);
//             }}
//           >
//             Max
//           </div>
//         </div>

//         {userData ? (
//           <button
//             type="button"
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//             onClick={onCreateGame}
//           >
//             Create Game
//           </button>
//         ) : (
//           <button
//             type="button"
//             onClick={connectWallet}
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//           >
//             Connect Wallet
//           </button>
//         )}
//       </div>
//     </section>
//   );
// }