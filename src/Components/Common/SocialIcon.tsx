import React from 'react';
import Icon from './Icon';
import type { SocialId } from '../../data/profile';

const SocialIcon: React.FC<{ id: SocialId; size?: number }> = ({ id, size }) => <Icon name={id} size={size} />;

export default SocialIcon;
