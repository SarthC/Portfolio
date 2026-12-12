import { useEffect, useMemo, useRef, useState } from 'react';
import type { ElementRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Billboard, Html, Line, OrbitControls } from '@react-three/drei';
import { PerspectiveCamera, Vector3 } from 'three';
import type { SkillCategory } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import SkillTreeFallback from './SkillTreeFallback';

interface SkillTree3DProps {
  categories: SkillCategory[];
}

interface HoveredNode {
  category: string;
  skill?: string;
}

interface BranchLayout {
  category: SkillCategory;
  color: string;
  anchor: Vector3;
  labelPosition: Vector3;
  direction: Vector3;
  leaves: Array<{ name: string; position: Vector3; labelPosition: Vector3 }>;
}

const darkPalette = ['#ff6861', '#f28a58', '#d85b88', '#ad78e8', '#e3b65e'];
const lightPalette = ['#ba2f2f', '#ad542e', '#a33256', '#7042a2', '#8e6e13'];

function SkillLabel({
  children,
  category = false,
  theme,
  color,
}: {
  children: string;
  category?: boolean;
  theme: 'light' | 'dark';
  color: string;
}) {
  return (
    <Html
      center
      distanceFactor={10}
      occlude={false}
      style={{ pointerEvents: 'none' }}
    >
      <span
        className={`skill-tree-3d-label${category ? ' skill-tree-3d-category-label' : ''}`}
        style={{
          color: theme === 'dark' ? '#f5f5f5' : '#171313',
          backgroundColor: theme === 'dark' ? 'rgba(0, 0, 0, 0.82)' : 'rgba(254, 253, 253, 0.94)',
          borderColor: color,
        }}
      >
        {children}
      </span>
    </Html>
  );
}

function SkillTreeScene({
  categories,
  theme,
  onInteract,
}: SkillTree3DProps & {
  theme: 'light' | 'dark';
  onInteract: () => void;
}) {
  const { camera, size } = useThree();
  const controls = useRef<ElementRef<typeof OrbitControls>>(null);
  const [hovered, setHovered] = useState<HoveredNode | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isFocusing, setIsFocusing] = useState(false);
  const focusTarget = useRef<{ camera: Vector3; target: Vector3 } | null>(null);

  useEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return;

    const aspect = size.width / Math.max(size.height, 1);
    const halfFovTangent = Math.tan((camera.fov * Math.PI) / 360);
    const fitDistance = Math.max(
      14,
      4.2 / halfFovTangent,
      6.3 / (aspect * halfFovTangent),
    );
    const target = controls.current?.target ?? new Vector3();
    const direction = camera.position.clone().sub(target).normalize();

    camera.position.copy(target).add(direction.multiplyScalar(fitDistance));
    camera.updateProjectionMatrix();
    controls.current?.update();
  }, [camera, size.height, size.width]);

  useEffect(() => {
    setSelectedCategory(null);
    setIsFocusing(false);
    focusTarget.current = null;
  }, [categories]);

  const branches = useMemo<BranchLayout[]>(() => {
    const palette = theme === 'dark' ? darkPalette : lightPalette;

    return categories.map((category, index) => {
      const angle = (index / Math.max(categories.length, 1)) * Math.PI * 2 + Math.PI / 2;
      const direction = new Vector3(Math.cos(angle), 0, Math.sin(angle));
      const level =
        categories.length === 1
          ? 0
          : 2.2 - (index / (categories.length - 1)) * 4.4;
      const anchor = direction.clone().multiplyScalar(2.6);
      anchor.y = level;
      const spread = Math.min(1.65, Math.max(0.55, category.skills.length * 0.14));
      const labelPosition = anchor.clone().add(direction.clone().multiplyScalar(0.22));
      labelPosition.y = level + 0.18;
      const tangent = new Vector3(-direction.z, 0, direction.x);

      return {
        category,
        color: palette[index % palette.length],
        anchor,
        labelPosition,
        direction,
        leaves: category.skills.map((name, skillIndex) => {
          const progress =
            category.skills.length === 1
              ? 0.5
              : skillIndex / (category.skills.length - 1);
          const angle = skillIndex * 2.399963229728653;
          const coneRadius = 0.45 + progress * 1.25;
          const position = anchor
            .clone()
            .add(direction.clone().multiplyScalar(1.8 + progress * 1.35))
            .add(tangent.clone().multiplyScalar(Math.cos(angle) * coneRadius));
          position.y += Math.sin(angle) * coneRadius;
          const labelPosition = position
            .clone()
            .add(direction.clone().multiplyScalar(0.18))
            .add(tangent.clone().multiplyScalar(0.7));
          labelPosition.y += skillIndex % 2 === 0 ? -0.12 : 0.12;
          return { name, position, labelPosition };
        }),
      };
    });
  }, [categories, theme]);

  useFrame((_, delta) => {
    const focus = focusTarget.current;
    const orbitControls = controls.current;
    if (!focus || !orbitControls) return;

    const easing = 1 - Math.exp(-delta * 4);
    camera.position.lerp(focus.camera, easing);
    orbitControls.target.lerp(focus.target, easing);
    orbitControls.update();

    if (
      camera.position.distanceToSquared(focus.camera) < 0.0004 &&
      orbitControls.target.distanceToSquared(focus.target) < 0.0004
    ) {
      focusTarget.current = null;
      setIsFocusing(false);
    }
  });

  const activeCategory = selectedCategory ?? hovered?.category;
  const rootColor = theme === 'dark' ? '#ff6861' : '#ba2f2f';
  const handleHover = (category: string, skill?: string) => {
    setHovered({ category, skill });
  };
  const focusBranch = (branch: BranchLayout) => {
    if (selectedCategory === branch.category.name) {
      setSelectedCategory(null);
      setHovered(null);
      focusTarget.current = null;
      setIsFocusing(false);
      onInteract();
      return;
    }

    const target = branch.anchor.clone();
    const cameraPosition = branch.anchor
      .clone()
      .add(branch.direction.clone().multiplyScalar(8.5));
    cameraPosition.y += 0.35;

    focusTarget.current = { camera: cameraPosition, target };
    setSelectedCategory(branch.category.name);
    setIsFocusing(true);
    onInteract();
  };

  return (
    <>
      <color attach="background" args={[theme === 'dark' ? '#050505' : '#fefdfd']} />
      <ambientLight intensity={theme === 'dark' ? 0.7 : 1.1} />
      <pointLight position={[0, 1, 4]} intensity={theme === 'dark' ? 18 : 10} color={rootColor} distance={10} />

      <mesh>
        <cylinderGeometry args={[0.07, 0.11, 5.8, 16]} />
        <meshStandardMaterial
          color={theme === 'dark' ? '#5f3333' : '#ba2f2f'}
          emissive={rootColor}
          emissiveIntensity={theme === 'dark' ? 0.5 : 0.25}
          metalness={0.25}
          roughness={0.45}
        />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.36, 24, 24]} />
        <meshBasicMaterial color={rootColor} transparent opacity={0.12} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshStandardMaterial color={rootColor} emissive={rootColor} emissiveIntensity={1.8} />
      </mesh>

      {branches.map((branch) => {
        const isBranchActive = activeCategory === branch.category.name;
        const isBranchHovered = hovered?.category === branch.category.name && !hovered.skill;

        return (
          <group key={branch.category.name}>
            <Line
              points={[new Vector3(0, branch.anchor.y, 0), branch.anchor]}
              color={isBranchActive ? branch.color : theme === 'dark' ? '#66616a' : '#b8a2a2'}
              lineWidth={isBranchActive ? 2.5 : 1.25}
              transparent
              opacity={isBranchActive ? 1 : 0.68}
              onPointerOver={(event) => {
                event.stopPropagation();
                handleHover(branch.category.name);
              }}
              onPointerOut={() => setHovered(null)}
              onClick={(event) => {
                event.stopPropagation();
                focusBranch(branch);
              }}
            />
            <mesh
              position={branch.anchor}
              onPointerOver={(event) => {
                event.stopPropagation();
                handleHover(branch.category.name);
              }}
              onPointerOut={() => setHovered(null)}
              onClick={(event) => {
                event.stopPropagation();
                focusBranch(branch);
              }}
            >
              <sphereGeometry args={[0.75, 14, 14]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
            <mesh position={branch.anchor}>
              <sphereGeometry args={[isBranchHovered ? 0.24 : 0.19, 18, 18]} />
              <meshStandardMaterial
                color={branch.color}
                emissive={branch.color}
                emissiveIntensity={isBranchActive ? 1.7 : 0.5}
              />
            </mesh>
            <Billboard position={branch.labelPosition}>
              <SkillLabel category theme={theme} color={branch.color}>
                {branch.category.name}
              </SkillLabel>
            </Billboard>
            {branch.leaves.map((leaf) => {
              const isLeafActive = isBranchActive && hovered?.skill === leaf.name;
                const isLeafLabelVisible = activeCategory === branch.category.name;
              return (
                <group key={leaf.name}>
                  <Line
                    points={[branch.anchor, leaf.position]}
                    color={isLeafActive ? branch.color : theme === 'dark' ? '#514e55' : '#cbbaba'}
                    lineWidth={isLeafActive ? 2 : 1}
                    transparent
                    opacity={isLeafActive ? 1 : 0.55}
                  />
                  <mesh
                    position={leaf.position}
                    onPointerOver={(event) => {
                      event.stopPropagation();
                      handleHover(branch.category.name, leaf.name);
                    }}
                    onPointerOut={() => setHovered(null)}
                    onClick={(event) => {
                      event.stopPropagation();
                      onInteract();
                    }}
                  >
                    <sphereGeometry args={[0.28, 12, 12]} />
                    <meshBasicMaterial transparent opacity={0} depthWrite={false} />
                  </mesh>
                  <mesh position={leaf.position}>
                    <sphereGeometry args={[isLeafActive ? 0.14 : 0.1, 14, 14]} />
                    <meshStandardMaterial
                      color={branch.color}
                      emissive={branch.color}
                      emissiveIntensity={isLeafActive ? 2 : isBranchActive ? 0.65 : 0.2}
                    />
                  </mesh>
                  <Billboard position={leaf.labelPosition}>
                    {isLeafLabelVisible && (
                      <SkillLabel theme={theme} color={branch.color}>
                        {leaf.name}
                      </SkillLabel>
                    )}
                  </Billboard>
                </group>
              );
            })}
          </group>
        );
      })}

      <OrbitControls
        ref={controls}
        enableDamping
        dampingFactor={0.06}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI * 0.2}
        maxPolarAngle={Math.PI * 0.8}
        minDistance={8}
        maxDistance={20}
        target={[0, 0, 0]}
        autoRotate={!hovered && !isInteracting && !isFocusing && !selectedCategory}
        autoRotateSpeed={0.12}
        onStart={() => {
          setIsInteracting(true);
          setSelectedCategory(null);
          onInteract();
        }}
        onEnd={() => setIsInteracting(false)}
      />
    </>
  );
}

export default function SkillTree3D({ categories }: SkillTree3DProps) {
  const { theme } = useTheme();
  const [hasInteracted, setHasInteracted] = useState(false);

  return (
    <>
      <ul className="sr-only" aria-label="All skill tree categories">
        {categories.map((category) => (
          <li key={category.name}>
            {category.name}
            <ul>
              {category.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <div className="skill-tree-3d-stage" role="region" aria-label="Interactive 3D skill tree">
        <Canvas
          camera={{ position: [0, 0.3, 14], fov: 42 }}
          dpr={[1, 1.5]}
          fallback={<SkillTreeFallback categories={categories} />}
        >
          <SkillTreeScene
            categories={categories}
            theme={theme}
            onInteract={() => setHasInteracted(true)}
          />
        </Canvas>
        <p className={`skill-tree-3d-hint${hasInteracted ? ' is-dismissed' : ''}`}>
          Drag to spin{' '}
          <span aria-hidden="true">·</span>
          {' '}Hover to reveal skills · Click to pin, click again to resume
        </p>
      </div>
    </>
  );
}
