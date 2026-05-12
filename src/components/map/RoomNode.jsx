import React from 'react';
import { motion } from 'framer-motion';
import { Lock, CheckCircle, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';

const ROOM_ICONS = {
  Reactor: '⚛️',
  Cafeteria: '🍔',
  Weapons: '⚔️',
  Navigation: '🛰️',
  Shields: '🛡️',
  Electrical: '⚡',
  Storage: '📦',
  Admin: '👤',
  Comms: '📡'
};

export default function RoomNode({ room, isUnlocked, isCompleted, onClick, x, y }) {
  const { progress } = useGame();

  return (
    <motion.div
      className={`room-node ${isUnlocked ? 'unlocked' : 'locked'} ${isCompleted ? 'completed' : ''}`}
      style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
      whileHover={isUnlocked ? { scale: 1.1, y: -5 } : {}}
      onClick={() => isUnlocked && onClick(room)}
    >
      <div className="room-icon">
        {!isUnlocked ? <Lock size={24} /> : ROOM_ICONS[room.room] || '🚀'}
      </div>
      <div className="room-label">{room.room}</div>
      {isCompleted && (
        <div className="status-indicator success">
          <CheckCircle size={16} />
        </div>
      )}
    </motion.div>
  );
}
