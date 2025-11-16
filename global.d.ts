// Root-level declarations to help TypeScript when node_modules aren't installed yet
declare module 'next/link';
declare module 'next/dynamic';
declare module 'next/image';
declare module 'next/font/google';
declare module 'next-themes';
declare module '@react-three/fiber';
declare module '@react-three/drei';
declare module 'three';

declare module '*.svg' {
  const content: any
  export default content
}
