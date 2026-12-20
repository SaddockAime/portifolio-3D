"use client"
import { Environment } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import clsx from 'clsx'
import React, { Suspense } from 'react'
import Rotatable from './Rotatable'

export const RenderModel = ({children, className, rotatable = true, rotateSurface = 'canvas'}) => {
  return (
    <Canvas
    className={clsx("w-screen h-screen -z-10 relative", className)}
    >
        <Suspense fallback={null}>
            {rotatable ? <Rotatable surface={rotateSurface}>{children}</Rotatable> : children}
        </Suspense>
        <Environment preset='warehouse' />
    </Canvas>
  )
}
