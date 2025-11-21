# KnightsTravails-OdinProject
This project implements a graph representing an 8×8 chessboard, where every square is a node, and every legal knight move is an edge.
Using this graph, the knightMoves() function performs a Breadth-First Search (BFS) to find the shortest possible path a knight can take from a starting square to a destination.

📌 Features

• Generates a full graph of a chessboard (createChessboardGraph()).

• Each square ("x,y") keeps a list of legal knight moves.

• Uses BFS to guarantee the shortest number of moves.

• Reconstructs the path using a parent map.

• Returns both:

   • number of steps,
   • the exact path the knight takes.
