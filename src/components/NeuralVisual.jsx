import { useMemo } from "react";
import Particles from "@tsparticles/react";

export default function NeuralVisual({ full = false }) {
  const options = useMemo(
    () => ({
      fullScreen: {
        enable: false,
      },

      background: {
        color: {
          value: "transparent",
        },
      },

      fpsLimit: 60,

      detectRetina: true,

      pauseOnBlur: true,

      pauseOnOutsideViewport: true,

      particles: {
        number: {
          value: 45,

          density: {
            enable: true,
            width: 500,
            height: 500,
          },
        },

        color: {
          value: "#8b5cf6",
        },

        links: {
          enable: true,

          distance: 125,

          color: "#8b5cf6",

          opacity: 0.18,

          width: 0.7,

          triangles: {
            enable: false,
          },
        },

        move: {
          enable: true,

          speed: 0.55,

          direction: "none",

          random: true,

          straight: false,

          outModes: {
            default: "bounce",
          },

          attract: {
            enable: false,
          },
        },

        opacity: {
          value: {
            min: 0.35,
            max: 0.9,
          },

          animation: {
            enable: true,

            speed: 0.7,

            minimumValue: 0.25,

            sync: false,
          },
        },

        size: {
          value: {
            min: 1,
            max: 2.5,
          },

          animation: {
            enable: true,

            speed: 1.5,

            minimumValue: 0.7,

            sync: false,
          },
        },

        shape: {
          type: "circle",
        },

        collisions: {
          enable: false,
        },
      },

      interactivity: {
        detectsOn: "window",

        events: {
          onHover: {
            enable: true,

            mode: [
              "grab",
              "bubble",
            ],
          },

          onClick: {
            enable: true,

            mode: "push",
          },

          resize: {
            enable: true,
          },
        },

        modes: {
          grab: {
            distance: 180,

            links: {
              opacity: 0.5,

              color: "#a78bfa",
            },
          },

          bubble: {
            distance: 160,

            size: 4,

            duration: 0.8,

            opacity: 1,
          },

          push: {
            quantity: 3,
          },
        },
      },

      emitters: {
        direction: "none",
      },

      smooth: true,

      style: {
        width: "100%",
        height: "100%",
      },

      responsive: [
        {
          maxWidth: 640,

          options: {
            particles: {
              number: {
                value: 28,
              },

              links: {
                distance: 100,
              },

              move: {
                speed: 0.4,
              },
            },

            interactivity: {
              events: {
                onHover: {
                  enable: false,
                },
              },
            },
          },
        },
      ],
    }),
    []
  );

  const containerClass = full
    ? "w-full h-full relative overflow-hidden"
    : "relative aspect-square w-full max-w-[540px] overflow-hidden";

  return (
    <div className={containerClass}>
      {/* Ambient AI glow */}

      <div
        className="
          pointer-events-none
          absolute
          inset-[15%]
          rounded-full
          bg-primary/[0.08]
          blur-[90px]
        "
      />

      {/* Secondary glow */}

      <div
        className="
          pointer-events-none
          absolute
          inset-[30%]
          rounded-full
          bg-primary/[0.06]
          blur-[60px]
        "
      />

      {/* Particle network */}

      <Particles
        id="ai-neural-network"
        options={options}
        className="
          absolute
          inset-0
          size-full
        "
      />

      {/* Central AI Core */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
        "
      >
        {/* Outer glow */}

        <div
          className="
            absolute
            -inset-10
            rounded-full
            bg-primary/[0.04]
            blur-2xl
          "
        />

        {/* Outer ring */}

        <div
          className="
            relative
            grid
            size-20
            place-items-center
            rounded-full
            border
            border-primary/10
          "
        >
          {/* Inner ring */}

          <div
            className="
              grid
              size-12
              place-items-center
              rounded-full
              border
              border-primary/25
              bg-background/30
              backdrop-blur-sm
            "
          >
            {/* AI core */}

            <div
              className="
                size-3
                rounded-full
                bg-primary
                shadow-[0_0_25px_hsl(var(--primary))]
                animate-pulse
              "
            />
          </div>
        </div>
      </div>

      {/* Subtle vignette */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          rounded-full
          bg-[radial-gradient(circle,transparent_40%,hsl(var(--background)/0.25)_100%)]
        "
      />
    </div>
  );
}