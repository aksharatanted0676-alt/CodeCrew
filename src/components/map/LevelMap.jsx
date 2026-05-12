import React, { useState } from 'react';
import RoomNode from './RoomNode';
import ConnectionPath from './ConnectionPath';
import { useGame } from '../../context/GameContext';
import { motion, AnimatePresence } from 'framer-motion';
import ChallengeModal from './ChallengeModal';

// Predefined coordinates for rooms to make the map look consistent
const ROOM_COORDINATES = {
  "Reactor": { x: 50, y: 50 },
  "Cafeteria": { x: 30, y: 30 },
  "Weapons": { x: 70, y: 30 },
  "Navigation": { x: 80, y: 50 },
  "Shields": { x: 70, y: 70 },
  "Electrical": { x: 30, y: 70 },
  "Storage": { x: 20, y: 50 },
  "Admin": { x: 50, y: 20 },
  "Comms": { x: 50, y: 80 }
};

export default function LevelMap({ language, challenges }) {
  const { progress } = useGame();
  const [selectedChallenge, setSelectedChallenge] = useState(null);

  const unlockedIds = progress.unlockedRooms[language] || [];
  const completedIds = progress.completedRooms[language] || [];

  return (
    <div className="game-map-container">
      {/* Background Stars */}
      <div className="stars-background">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="star"
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() * 3 + 'px',
              height: Math.random() * 3 + 'px',
              background: '#fff',
              borderRadius: '50%',
              opacity: Math.random()
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity
            }}
          />
        ))}
      </div>

      {/* Connection Paths */}
      {challenges.map(challenge => {
        const startCoords = ROOM_COORDINATES[challenge.room] || { x: 50, y: 50 };
        return challenge.connections?.map(nextId => {
          const nextChallenge = challenges.find(c => c.id === nextId);
          if (!nextChallenge) return null;
          const endCoords = ROOM_COORDINATES[nextChallenge.room] || { x: 50, y: 50 };
          
          return (
            <ConnectionPath
              key={`${challenge.id}-${nextId}`}
              start={startCoords}
              end={endCoords}
              isUnlocked={unlockedIds.includes(nextId)}
              isCompleted={completedIds.includes(challenge.id) && completedIds.includes(nextId)}
            />
          );
        });
      })}

      {/* Room Nodes */}
      {challenges.map(challenge => {
        const coords = ROOM_COORDINATES[challenge.room] || { x: 50, y: 50 };
        return (
          <RoomNode
            key={challenge.id}
            room={challenge}
            x={coords.x}
            y={coords.y}
            isUnlocked={unlockedIds.includes(challenge.id)}
            isCompleted={completedIds.includes(challenge.id)}
            onClick={() => setSelectedChallenge(challenge)}
          />
        );
      })}

      {/* Challenge Modal */}
      <AnimatePresence>
        {selectedChallenge && (
          <ChallengeModal
            challenge={selectedChallenge}
            language={language}
            onClose={() => setSelectedChallenge(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
