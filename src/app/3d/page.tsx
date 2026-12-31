"use client";

import { useEffect, useRef } from "react";

import type {
    Engine as BabylonEngine,
    Scene as BabylonScene,
} from "@babylonjs/core";

export default function SofaViewer() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) return;

        let engine: BabylonEngine | undefined;
        let scene: BabylonScene | undefined;
        let cancelled = false;

        const initialize = async () => {
            // Load Babylon and GLB loader only in browser
            const B = await import("@babylonjs/core");
            await import("@babylonjs/loaders/glTF");

            if (cancelled) return;

            engine = new B.Engine(canvas, true, {
                preserveDrawingBuffer: false,
                stencil: true,
            });

            scene = new B.Scene(engine);

            // ------------------------------------------------
            // CAMERA
            // ------------------------------------------------

            // const camera = new B.ArcRotateCamera(
            //     "camera",
            //     -Math.PI / 2,
            //     Math.PI / 2.5,
            //     3.5,
            //     new B.Vector3(5, 0, 0),
            //     scene
            // );

            // camera.attachControl(canvas, true);

            // camera.wheelPrecision = 40;
            // camera.lowerRadiusLimit = 0.3;
            // camera.upperRadiusLimit = 10;

            // ------------------------------------------------
            // CAMERA
            // ------------------------------------------------

            const camera = new B.UniversalCamera(
                "camera",
                new B.Vector3(5, 2.2, -7),
                scene
            );

            // Initial viewing direction
            // This does NOT lock the camera to a target.
            // It only sets its initial rotation.
            camera.setTarget(new B.Vector3(5, 0.8, 0));

            // Movement speed
            camera.speed = 0.15;
            camera.inertia = 0.75;

            // Mouse rotation sensitivity
            camera.angularSensibility = 2500;

            // WASD movement
            camera.keysUp = [87];       // W
            camera.keysDown = [83];     // S
            camera.keysLeft = [65];     // A
            camera.keysRight = [68];    // D

            // Vertical movement
            camera.keysUpward = [69, 32];   // E / Space
            camera.keysDownward = [81];     // Q

            camera.minZ = 0.05;

            // Important: false prevents browser default behavior
            camera.attachControl(canvas, true);

            // ------------------------------------------------
            // LIGHTING
            // ------------------------------------------------

            const hemiLight = new B.HemisphericLight(
                "hemiLight",
                new B.Vector3(0, 1, 0),
                scene
            );

            hemiLight.intensity = 0.8;

            const directionalLight = new B.DirectionalLight(
                "directionalLight",
                new B.Vector3(-1, -2, -1),
                scene
            );

            directionalLight.intensity = 5;

            // ------------------------------------------------
            // LOAD GLB
            // ------------------------------------------------

            const result = await B.SceneLoader.ImportMeshAsync(
                "",
                "/assets/models/",
                "alvan-velvet.glb",
                scene
            );

            if (cancelled) return;

            // ------------------------------------------------
            // LOAD TEXTURES
            // ------------------------------------------------

            //   const baseColorTexture = new B.Texture(
            //     "/assets/sofa/textures/fabric/base-color.png",
            //     scene
            //   );

            //   const normalHeightTexture = new B.Texture(
            //     "/assets/sofa/textures/fabric/normal-height.png",
            //     scene
            //   );

            //   const roughnessTexture = new B.Texture(
            //     "/assets/sofa/textures/fabric/roughness.png",
            //     scene
            //   );

            // Color management
            //   baseColorTexture.gammaSpace = true;

            //   normalHeightTexture.gammaSpace = false;
            //   roughnessTexture.gammaSpace = false;

            // ------------------------------------------------
            // CREATE FABRIC MATERIAL
            // ------------------------------------------------

            const fabricMaterial = new B.PBRMaterial(
                "Velvet",
                scene
            );

            //   fabricMaterial.albedoTexture = baseColorTexture;

            //   fabricMaterial.bumpTexture = normalHeightTexture;

            //   fabricMaterial.microSurfaceTexture = roughnessTexture;

            fabricMaterial.metallic = 0;
            fabricMaterial.roughness = 1;

            // Normal strength
            //   fabricMaterial.bumpTexture.level = 1;

            // ------------------------------------------------
            // PARALLAX OCCLUSION MAPPING
            // ------------------------------------------------

            fabricMaterial.useParallax = true;

            fabricMaterial.useParallaxOcclusion = true;

            fabricMaterial.parallaxScaleBias = 0.06;

            // ------------------------------------------------
            // APPLY MATERIAL TO FABRIC MESHES
            // ------------------------------------------------

            const fabricMeshes = result.meshes.filter((mesh) =>
                mesh.name.startsWith("Fabric_")
            );

            if (fabricMeshes.length === 0) {
                console.warn(
                    "No fabric meshes found. Check your Blender object names."
                );
            }

            fabricMeshes.forEach((mesh) => {
                mesh.material = fabricMaterial;
            });

            // ------------------------------------------------
            // RENDER
            // ------------------------------------------------

            engine.runRenderLoop(() => {
                scene?.render();
            });

            const handleResize = () => {
                engine?.resize();
            };

            window.addEventListener("resize", handleResize);

            // Remove resize listener on dispose
            scene.onDisposeObservable.add(() => {
                window.removeEventListener("resize", handleResize);
            });
        };

        initialize().catch((error) => {
            console.error("Babylon initialization failed:", error);
        });

        // return () => {
        //     cancelled = true;
        //     scene?.dispose();
        //     engine?.dispose();
        // };
    }, []);

    let handleWheel: ((event: WheelEvent) => void) | undefined;

    return (
        <>
            {/* <canvas
                ref={canvasRef}
                style={{
                    width: "100%",
                    height: "600px",
                    display: "block",
                    touchAction: "none",
                }}
            /> */}
            <canvas
                ref={canvasRef}
                tabIndex={0}
                style={{
                    width: "100%",
                    height: "600px",
                    display: "block",
                    touchAction: "none",
                    overscrollBehavior: "contain",
                    outline: "none",
                }}
            />
        </>

    );
}