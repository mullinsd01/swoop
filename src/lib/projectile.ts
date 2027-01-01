/**
 * The physics behind the playable lesson, in metres and seconds. Sideways speed
 * never changes and the fall only depends on time, which is the whole lesson.
 */

const GRAVITY = 9.8;
export const TABLE_HEIGHT = 0.8;
export const FIRST_LAUNCH = 1.5;
export const FASTER_LAUNCH = FIRST_LAUNCH * 2;

/** About 0.40 seconds from table to floor, whatever the sideways speed. */
export const FALL_TIME = Math.sqrt((2 * TABLE_HEIGHT) / GRAVITY);

/** How many times slower than real life the animation runs. */
export const SLOW_MOTION = 4;

/** Metres moved sideways after `time` seconds at a constant speed. */
export const travelled = (speed: number, time: number) => speed * time;

/** Metres fallen after `time` seconds, starting from rest. */
export const fallen = (time: number) => 0.5 * GRAVITY * time * time;
