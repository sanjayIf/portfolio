import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'

export function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        luminanceThreshold={1}
        luminanceSmoothing={0.9}
        intensity={1}
        mipmapBlur
      />
      <Vignette offset={0.35} darkness={0.6} />
    </EffectComposer>
  )
}
