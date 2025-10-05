import React, { useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Loader2, MapPin, Target, Zap } from "lucide-react";
import * as THREE from "three";

interface GlobalMapProps {
  asteroid: any;
  impactData: any;
  isSimulating: boolean;
}

const GlobalMap: React.FC<GlobalMapProps> = ({
  asteroid,
  impactData,
  isSimulating,
}) => {
  const mapRef = useRef<HTMLDivElement>(null);

  // --- Three.js 3D Earth setup ---
  useEffect(() => {
    if (!mapRef.current) return;

    let scene: THREE.Scene,
      camera: THREE.PerspectiveCamera,
      renderer: THREE.WebGLRenderer,
      planetGroup: THREE.Group,
      controls: any,
      animationId: number;

    const init = () => {
      // Scene
      scene = new THREE.Scene();

      // Camera
      camera = new THREE.PerspectiveCamera(
        50,
        mapRef.current!.clientWidth / mapRef.current!.clientHeight,
        0.1,
        5000
      );
      camera.position.set(0, 0, 5);

      // Renderer
      renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(mapRef.current!.clientWidth, mapRef.current!.clientHeight);
      renderer.setClearColor(0x000000);
      mapRef.current!.appendChild(renderer.domElement);

      // Textures
      const loader = new THREE.TextureLoader();
      const earthTexture = loader.load(
        "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg"
      );
      const bumpMap = loader.load(
        "https://www.solarsystemscope.com/textures/download/8k_earth_normal_map.jpg"
      );
      const specularMap = loader.load(
        "https://threejs.org/examples/textures/planets/earth_specular_2048.jpg"
      );

      // Earth group
      planetGroup = new THREE.Group();
      scene.add(planetGroup);

      // Earth sphere
      const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
      const earthMaterial = new THREE.MeshPhongMaterial({
        map: earthTexture,
        bumpMap: bumpMap,
        bumpScale: 0.05,
        specularMap: specularMap,
        specular: new THREE.Color(0x222222),
      });
      const earthMesh = new THREE.Mesh(earthGeometry, earthMaterial);
      planetGroup.add(earthMesh);

      // Latitude, longitude, equator, stars
      addLatLongLines(planetGroup, 1.01);
      addEquator(planetGroup, 1.02);
      addStars(scene);

      // Lighting
      const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
      dirLight.position.set(5, 3, 5);
      scene.add(dirLight);
      const ambientLight = new THREE.AmbientLight(0x555555);
      scene.add(ambientLight);

      // Handle Resize
      const handleResize = () => {
        if (!mapRef.current) return;
        const { clientWidth, clientHeight } = mapRef.current;
        camera.aspect = clientWidth / clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(clientWidth, clientHeight);
      };
      window.addEventListener("resize", handleResize);

      // --- Draw impact point if data available ---
      if (impactData && impactData.location) {
        const { lat, lng } = impactData.location;
        const impactMarker = createImpactMarker(lat, lng, 1.03);
        planetGroup.add(impactMarker);
      }

      // Animate
      const animate = () => {
        animationId = requestAnimationFrame(animate);
        planetGroup.rotation.y += 0.001;
        renderer.render(scene, camera);
      };
      animate();

      // Cleanup
      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener("resize", handleResize);
        renderer.dispose();
        mapRef.current!.innerHTML = "";
      };
    };

    // --- Utility Functions ---
    const addLatLongLines = (group: THREE.Group, radius: number) => {
      const material = new THREE.LineBasicMaterial({ color: 0xffff00 });

      for (let latDeg = -80; latDeg <= 80; latDeg += 20) {
        const lat = THREE.MathUtils.degToRad(latDeg);
        const points: THREE.Vector3[] = [];
        for (let lonDeg = 0; lonDeg <= 360; lonDeg += 5) {
          const lon = THREE.MathUtils.degToRad(lonDeg);
          const x = radius * Math.cos(lat) * Math.cos(lon);
          const y = radius * Math.sin(lat);
          const z = radius * Math.cos(lat) * Math.sin(lon);
          points.push(new THREE.Vector3(x, y, z));
        }
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const line = new THREE.Line(geometry, material);
        group.add(line);
      }

      for (let lonDeg = 0; lonDeg < 360; lonDeg += 20) {
        const lon = THREE.MathUtils.degToRad(lonDeg);
        const points: THREE.Vector3[] = [];
        for (let latDeg = -90; latDeg <= 90; latDeg += 5) {
          const lat = THREE.MathUtils.degToRad(latDeg);
          const x = radius * Math.cos(lat) * Math.cos(lon);
          const y = radius * Math.sin(lat);
          const z = radius * Math.cos(lat) * Math.sin(lon);
          points.push(new THREE.Vector3(x, y, z));
        }
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const line = new THREE.Line(geometry, material);
        group.add(line);
      }
    };

    const addEquator = (group: THREE.Group, radius: number) => {
      const material = new THREE.LineBasicMaterial({ color: 0xff0000 });
      const points: THREE.Vector3[] = [];
      for (let lonDeg = 0; lonDeg <= 360; lonDeg += 5) {
        const lon = THREE.MathUtils.degToRad(lonDeg);
        const x = radius * Math.cos(lon);
        const y = 0;
        const z = radius * Math.sin(lon);
        points.push(new THREE.Vector3(x, y, z));
      }
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(geometry, material);
      group.add(line);
    };

    const addStars = (scene: THREE.Scene) => {
      const geometry = new THREE.BufferGeometry();
      const starCount = 3000;
      const positions = new Float32Array(starCount * 3);

      for (let i = 0; i < starCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 4000;
      }

      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({ color: 0xffffff, size: 0.7 });
      const stars = new THREE.Points(geometry, material);
      scene.add(stars);
    };

    const createImpactMarker = (lat: number, lon: number, radius: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const x = -radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      const markerGeom = new THREE.SphereGeometry(0.03, 16, 16);
      const markerMat = new THREE.MeshBasicMaterial({ color: 0xff0000 });
      const marker = new THREE.Mesh(markerGeom, markerMat);
      marker.position.set(x, y, z);
      return marker;
    };

    // Initialize globe
    const cleanup = init();
    return cleanup;
  }, [impactData]);

  // --- JSX Layout (same as before) ---
  return (
    <Card className="bg-space-surface border-space-elevated h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-cosmic-blue" />
          Global Impact Visualization
        </CardTitle>
        <CardDescription>
          Interactive 3D Earth model showing asteroid trajectory and impact zones
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <div
            ref={mapRef}
            className="w-full h-96 bg-black rounded-lg border border-space-elevated overflow-hidden"
          >
            {isSimulating ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-center z-10">
                <Loader2 className="h-12 w-12 animate-spin text-cosmic-blue" />
                <div>
                  <p className="text-lg font-semibold">Calculating Impact Trajectory</p>
                  <p className="text-muted-foreground">Processing orbital mechanics...</p>
                </div>
              </div>
            ) : !impactData ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground z-10">
                <Globe className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">Awaiting Simulation Data</p>
                <p>Run an impact simulation to visualize results</p>
              </div>
            ) : null}
          </div>

          {impactData && !isSimulating && (
            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Badge className="bg-gradient-cosmic text-primary-foreground">
                    <MapPin className="mr-1 h-3 w-3" />
                    Impact Location
                  </Badge>
                  <p className="text-sm">
                    {impactData.location.lat.toFixed(4)}°N,{" "}
                    {impactData.location.lng.toFixed(4)}°W
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Surface: {impactData.surfaceType}
                  </p>
                </div>

                <div className="space-y-2">
                  <Badge className="bg-solar-orange text-white">
                    <Target className="mr-1 h-3 w-3" />
                    Blast Radius
                  </Badge>
                  <p className="text-sm">{impactData.blastRadius} km</p>
                  <p className="text-xs text-muted-foreground">
                    Crater: {impactData.craterDiameter} km diameter
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 p-4 bg-space-elevated rounded-lg">
                <div className="text-center">
                  <Zap className="h-6 w-6 mx-auto mb-1 text-cosmic-blue" />
                  <p className="text-sm font-semibold">
                    {impactData.kineticEnergy.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">Joules</p>
                </div>
                <div className="text-center">
                  <Target className="h-6 w-6 mx-auto mb-1 text-solar-orange" />
                  <p className="text-sm font-semibold">
                    {impactData.seismicMagnitude.toFixed(1)}
                  </p>
                  <p className="text-xs text-muted-foreground">Magnitude</p>
                </div>
                <div className="text-center">
                  <MapPin className="h-6 w-6 mx-auto mb-1 text-danger-red" />
                  <p className="text-sm font-semibold">
                    {impactData.estimatedCasualties.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">At Risk</p>
                </div>
              </div>

              <div className="text-xs text-muted-foreground text-center">
                Simulation based on {asteroid?.name} impact scenario
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default GlobalMap;
