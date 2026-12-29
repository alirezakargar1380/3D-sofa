'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Color3,
  Color4,
  Engine,
  Scene,
  Vector3,
  ArcRotateCamera,
  HemisphericLight,
  DirectionalLight,
  SceneLoader,
  type PBRMaterial,
} from '@babylonjs/core';
import '@babylonjs/loaders/glTF';

import { Box, CircularProgress, Stack, Typography } from '@mui/material';

// ----------------------------------------------------------------------

type Props = {
  bodyColor: string;
  armColor: string;
  pillowColor: string;
  autoRotate: boolean;
};

export default function SofaEditorCanvas({ bodyColor, armColor, pillowColor, autoRotate }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const materialsRef = useRef<Record<string, PBRMaterial>>({});
  const cameraRef = useRef<ArcRotateCamera | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const colorsRef = useRef({ bodyColor, armColor, pillowColor });
  colorsRef.current = { bodyColor, armColor, pillowColor };

  const applyColors = () => {
    const materials = materialsRef.current;
    const colors = colorsRef.current;
    const set = (name: string, hex: string) => {
      const material = materials[name];
      if (material) {
        material.albedoColor = Color3.FromHexString(hex).toLinearSpace();
        // The Blender export bakes a strong cream sheen into the fabric
        // materials; left on, it washes every chosen color out to grey.
        if (material.sheen) material.sheen.isEnabled = false;
      }
    };
    set('BodyFabric', colors.bodyColor);
    set('ArmFabric', colors.armColor);
    set('PillowFabric', colors.pillowColor);
  };

  useEffect(() => {
    applyColors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bodyColor, armColor, pillowColor]);

  useEffect(() => {
    if (cameraRef.current) {
      cameraRef.current.useAutoRotationBehavior = autoRotate;
      if (cameraRef.current.autoRotationBehavior) {
        cameraRef.current.autoRotationBehavior.idleRotationSpeed = 0.6;
      }
    }
  }, [autoRotate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const engine = new Engine(canvas, true, { preserveDrawingBuffer: true });
    const scene = new Scene(engine);
    scene.clearColor = new Color4(0, 0, 0, 0);

    const camera = new ArcRotateCamera(
      'camera',
      Math.PI / 2 - 0.55,
      1.18,
      3.6,
      new Vector3(0, 0.48, 0),
      scene
    );
    camera.attachControl(canvas, true);
    camera.lowerRadiusLimit = 2.2;
    camera.upperRadiusLimit = 5.5;
    camera.lowerBetaLimit = 0.6;
    camera.upperBetaLimit = 1.5;
    camera.panningSensibility = 0;
    camera.wheelPrecision = 60;
    camera.useAutoRotationBehavior = autoRotate;
    if (camera.autoRotationBehavior) camera.autoRotationBehavior.idleRotationSpeed = 0.6;
    cameraRef.current = camera;

    const hemi = new HemisphericLight('hemi', new Vector3(0, 1, 0), scene);
    hemi.intensity = 0.7;
    hemi.groundColor = Color3.FromHexString('#8A6D4F');

    const key = new DirectionalLight('key', new Vector3(-0.6, -1, -0.4), scene);
    key.position = new Vector3(2.5, 4, 2);
    key.intensity = 1.2;

    const fill = new DirectionalLight('fill', new Vector3(0.7, -0.5, 0.6), scene);
    fill.position = new Vector3(-3, 2, -2);
    fill.intensity = 0.4;

    let disposed = false;

    SceneLoader.ImportMeshAsync('', '/assets/models/', 'sofa.glb', scene)
      .then((result) => {
        if (disposed) return;
        result.meshes.forEach((mesh) => {
          // hide the studio ground baked into the Blender export
          if (mesh.name === 'Ground' || mesh.material?.name === 'StudioGround') {
            mesh.isVisible = false;
          }
        });
        scene.materials.forEach((material) => {
          materialsRef.current[material.name] = material as PBRMaterial;
        });
        applyColors();
        setLoading(false);
      })
      .catch(() => {
        if (!disposed) {
          setLoading(false);
          setFailed(true);
        }
      });

    engine.runRenderLoop(() => scene.render());

    const resize = () => engine.resize();
    window.addEventListener('resize', resize);

    return () => {
      disposed = true;
      window.removeEventListener('resize', resize);
      scene.dispose();
      engine.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Box sx={{ position: 'relative', width: 1, aspectRatio: '4/3' }}>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', display: 'block', touchAction: 'none', outline: 'none' }}
      />
      {(loading || failed) && (
        <Stack
          alignItems="center"
          justifyContent="center"
          spacing={1.5}
          sx={{ position: 'absolute', inset: 0, color: 'grey.300' }}
        >
          {loading && <CircularProgress size={30} sx={{ color: 'primary.light' }} />}
          <Typography variant="body2">
            {failed ? 'مدل سه‌بعدی بارگذاری نشد' : 'در حال بارگذاری مدل سه‌بعدی…'}
          </Typography>
        </Stack>
      )}
    </Box>
  );
}
