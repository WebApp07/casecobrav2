"use client";

import HandleComponent from "@/components/HandleComponent";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn, formatPrice } from "@/lib/utils";
import NextImage from "next/image";
import { Rnd } from "react-rnd";
import { RadioGroup } from "@headlessui/react";
import { useRef, useState } from "react";
import {
  COLORS,
  FINISHES,
  MATERIALS,
  MODELS,
  getColorCss,
} from "@/validators/option-validator";
import { Label } from "@/components/ui/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Check,
  ChevronsUpDown,
  Search,
  Smartphone,
} from "lucide-react";
import { BASE_PRICE, PRODUCT_PRICES } from "@/config/products";
import { toast } from "sonner";
import { useUploadThing } from "@/lib/uploadthing";
import { useMutation } from "@tanstack/react-query";
import { saveConfig as _saveConfig, SaveConfigArgs } from "./actions";
import { useRouter } from "next/navigation";

interface DesignConfiguratorProps {
  configId: string;
  imageUrl: string;
  imageDimensions: { width: number; height: number };
}

const DesignConfigurator = ({
  configId,
  imageUrl,
  imageDimensions,
}: DesignConfiguratorProps) => {
  const router = useRouter();

  const [modelSearch, setModelSearch] = useState("");

  const { mutate: saveConfig, isPending } = useMutation({
    mutationKey: ["save-config"],
    mutationFn: async (args: SaveConfigArgs) => {
      await Promise.all([saveConfiguration(), _saveConfig(args)]);
    },

    onError: () => {
      toast.error("Something went wrong", {
        description: "There was an error on our end. Please try again.",
      });
    },
    onSuccess: () => {
      router.push(`/configure/preview?id=${configId}`);
    },
  });

  const [options, setOptions] = useState<{
    color: string;
    model: (typeof MODELS.options)[number];
    material: (typeof MATERIALS.options)[number];
    finish: (typeof FINISHES.options)[number];
    magsafeCharger: boolean;
  }>({
    color: COLORS[0].value,
    model:
      MODELS.options.find((option) => option.value === "iphone18") ??
      MODELS.options[0],
    material: MATERIALS.options[0],
    finish: FINISHES.options[0],
    magsafeCharger: false,
  });

  const selectedColor = COLORS.find((color) => color.value === options.color);
  const colorLabel = selectedColor?.label ?? "Custom";

  const filteredModels = MODELS.options.filter((model) =>
    model.label.toLowerCase().includes(modelSearch.toLowerCase()),
  );

  const modelGroups = filteredModels.reduce<
    Record<string, (typeof MODELS.options)[number][]>
  >((groups, model) => {
    const group = `iPhone ${model.label.split(" ")[1]}`;
    groups[group] = [...(groups[group] ?? []), model];
    return groups;
  }, {});

  const [renderedDimension, setRenderedDimension] = useState({
    width: imageDimensions.width / 4,
    height: imageDimensions.height / 4,
  });

  const [renderedPosition, setRenderedPosition] = useState({
    x: 150,
    y: 205,
  });

  const phoneCaseRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { startUpload } = useUploadThing("imageUploader");

  //calculates the exact position and size of a phone case
  async function saveConfiguration() {
    try {
      const {
        left: caseLeft,
        top: caseTop,
        width,
        height,
      } = phoneCaseRef.current!.getBoundingClientRect();

      const { left: containerLeft, top: containerTop } =
        containerRef.current!.getBoundingClientRect();

      const leftOffset = caseLeft - containerLeft;
      const topOffset = caseTop - containerTop;

      const actualX = renderedPosition.x - leftOffset;
      const actualY = renderedPosition.y - topOffset;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      const userImage = new Image();
      userImage.crossOrigin = "anonymous";
      userImage.src = imageUrl;
      await new Promise((resolve) => (userImage.onload = resolve));

      ctx?.drawImage(
        userImage,
        actualX,
        actualY,
        renderedDimension.width,
        renderedDimension.height,
      );

      const base64 = canvas.toDataURL();
      const base64Data = base64.split(",")[1];

      const blob = base64ToBlob(base64Data, "image/png");

      const file = new File([blob], "filename.png", { type: "image/png" });
      await startUpload([file], { configId });
    } catch (err) {
      toast.error("Something went wrong", {
        description:
          "There was a problem saving your config, please try again.",
      });
    }
  }

  function base64ToBlob(base64: string, mimeType: string) {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  }

  return (
    <div className="relative mt-20 grid grid-cols-1 lg:grid-cols-3 mb-20 pb-20">
      <div
        ref={containerRef}
        className="relative h-[37.5rem] overflow-hidden col-span-2 w-full max-w-4xl flex items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-12 text-center focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        <div className="relative w-60 bg-opacity-50 pointer-events-none aspect-[896/1831]">
          <AspectRatio
            ref={phoneCaseRef}
            ratio={896 / 1831}
            className="pointer-events-none relative z-50 aspect-[896/1831] w-full"
          >
            <NextImage
              fill
              alt="phone image"
              src="/phone-template.png"
              className="pointer-events-none z-50 select-none"
            />
          </AspectRatio>
          <div className="absolute z-40 inset-0 left-[3px] top-px right-[3px] bottom-px rounded-[32px] shadow-[0_0_0_99999px_rgba(229,231,235,0.6)]" />
          <div
            className="absolute inset-0 left-[3px] top-px right-[3px] bottom-px rounded-[32px]"
            style={{ background: getColorCss(options.color) }}
          />
        </div>

        <Rnd
          default={{
            x: 150,
            y: 205,
            height: imageDimensions.height / 4,
            width: imageDimensions.width / 4,
          }}
          onResizeStop={(_, __, ref, ___, { x, y }) => {
            setRenderedDimension({
              height: parseInt(ref.style.height.slice(0, -2)),
              width: parseInt(ref.style.width.slice(0, -2)),
            });
            setRenderedPosition({ x, y });
          }}
          onDragStop={(_, data) => {
            const { x, y } = data;
            setRenderedPosition({ x, y });
          }}
          className="absolute z-20 border-[3px] border-primary"
          lockAspectRatio
          resizeHandleComponent={{
            bottomRight: <HandleComponent />,
            bottomLeft: <HandleComponent />,
            topRight: <HandleComponent />,
            topLeft: <HandleComponent />,
          }}
        >
          <div className="relative w-full h-full">
            <NextImage
              src={imageUrl}
              fill
              alt="your image"
              className="pointer-events-none"
            />
          </div>
        </Rnd>
      </div>

      <div className="h-[37.5rem] w-full col-span-full lg:col-span-1 flex flex-col bg-white">
        <ScrollArea className="relative flex-1 overflow-auto">
          <div
            aria-hidden="true"
            className="absolute z-10 inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white pointer-events-none"
          />

          <div className="px-8 pb-12 pt-8">
            <h2 className="tracking-tight font-bold text-3xl">
              Customize your case
            </h2>

            <div className="w-full h-px bg-zinc-200 my-6" />

            <div className="relative mt-4 h-full flex flex-col justify-between">
              <div className="flex flex-col gap-6">
                <RadioGroup
                  value={options.color}
                  onChange={(val) => {
                    setOptions((prev) => ({
                      ...prev,
                      color: val,
                    }));
                  }}
                >
                  <Label>Color: {colorLabel}</Label>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {COLORS.map((color) => (
                      <RadioGroup.Option
                        key={color.value}
                        value={color.value}
                        className={({ checked }) =>
                          cn(
                            "relative -m-0.5 flex cursor-pointer items-center justify-center rounded-full border-2 border-transparent p-0.5",
                            {
                              "border-zinc-900": checked,
                            },
                          )
                        }
                      >
                        <span
                          className="h-8 w-8 rounded-full border border-black border-opacity-10"
                          style={{ background: color.css }}
                        />
                      </RadioGroup.Option>
                    ))}
                  </div>
                </RadioGroup>

                <label className="flex cursor-pointer items-center gap-3">
                  <span
                    className={cn(
                      "h-8 w-8 rounded-full border border-black border-opacity-10",
                      options.color.startsWith("#") &&
                        "ring-2 ring-zinc-900 ring-offset-2",
                    )}
                    style={{
                      background: options.color.startsWith("#")
                        ? options.color
                        : "#ffffff",
                    }}
                  />
                  <input
                    type="color"
                    value={
                      options.color.startsWith("#") ? options.color : "#ffffff"
                    }
                    onChange={(event) =>
                      setOptions((prev) => ({
                        ...prev,
                        color: event.target.value,
                      }))
                    }
                    className="sr-only"
                  />
                  <span className="text-sm text-zinc-600">Custom color</span>
                </label>

                <div className="relative flex flex-col gap-2 w-full">
                  <div className="flex items-center justify-between">
                    <Label>Model</Label>
                    <span className="text-xs text-zinc-500">
                      {MODELS.options.length} models
                    </span>
                  </div>
                  <DropdownMenu
                    onOpenChange={(open) => {
                      if (!open) setModelSearch("");
                    }}
                  >
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        className="h-12 w-full justify-between rounded-lg px-3 font-normal"
                      >
                        <span className="flex items-center gap-2.5">
                          <Smartphone className="h-4 w-4 text-zinc-500" />
                          {options.model.label}
                        </span>
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      sideOffset={6}
                      className="w-[var(--radix-dropdown-menu-trigger-width)] min-w-[260px] p-0"
                    >
                      <div className="flex items-center gap-2 border-b px-3">
                        <Search className="h-4 w-4 text-zinc-400" />
                        <input
                          value={modelSearch}
                          onChange={(event) =>
                            setModelSearch(event.target.value)
                          }
                          placeholder="Search models..."
                          className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
                        />
                      </div>
                      <div className="max-h-72 overflow-y-auto p-1.5">
                        {filteredModels.length === 0 ? (
                          <p className="p-4 text-center text-sm text-zinc-500">
                            No models found
                          </p>
                        ) : (
                          Object.entries(modelGroups).map(([group, models]) => (
                            <div key={group}>
                              <p className="px-2 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
                                {group}
                              </p>
                              {models.map((model) => {
                                const selected =
                                  model.value === options.model.value;

                                return (
                                  <DropdownMenuItem
                                    key={model.value}
                                    onSelect={() => {
                                      setOptions((prev) => ({
                                        ...prev,
                                        model,
                                      }));
                                    }}
                                    className={cn(
                                      "flex cursor-pointer items-center gap-2 p-2 text-sm",
                                      {
                                        "bg-zinc-100": selected,
                                      },
                                    )}
                                  >
                                    <Check
                                      className={cn("h-4 w-4", {
                                        "opacity-0": !selected,
                                      })}
                                    />
                                    {model.label}
                                  </DropdownMenuItem>
                                );
                              })}
                            </div>
                          ))
                        )}
                      </div>
                      <p className="border-t px-3 py-2 text-xs text-zinc-500">
                        {filteredModels.length} of {MODELS.options.length}{" "}
                        models
                      </p>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {[MATERIALS, FINISHES].map(
                  ({ name, options: selectableOptions }) => (
                    <RadioGroup
                      key={name}
                      value={options[name]}
                      onChange={(val) => {
                        setOptions((prev) => ({
                          ...prev,
                          [name]: val,
                        }));
                      }}
                    >
                      <Label>
                        {name.slice(0, 1).toUpperCase() + name.slice(1)}
                      </Label>
                      <div className="mt-3 space-y-4">
                        {selectableOptions.map((option) => (
                          <RadioGroup.Option
                            key={option.value}
                            value={option}
                            className={({ active, checked }) =>
                              cn(
                                "relative block cursor-pointer rounded-lg bg-white px-6 py-4 shadow-sm border-2 border-zinc-200 focus:outline-none ring-0 focus:ring-0 outline-none sm:flex sm:justify-between",
                                {
                                  "border-primary": active || checked,
                                },
                              )
                            }
                          >
                            <span className="flex items-center">
                              <span className="flex flex-col text-sm">
                                <RadioGroup.Label
                                  className="font-medium text-gray-900"
                                  as="span"
                                >
                                  {option.label}
                                </RadioGroup.Label>

                                {option.description ? (
                                  <RadioGroup.Description
                                    as="span"
                                    className="text-gray-500"
                                  >
                                    <span className="block sm:inline">
                                      {option.description}
                                    </span>
                                  </RadioGroup.Description>
                                ) : null}
                              </span>
                            </span>

                            <RadioGroup.Description
                              as="span"
                              className="mt-2 flex text-sm sm:ml-4 sm:mt-0 sm:flex-col sm:text-right"
                            >
                              <span className="font-medium text-gray-900">
                                {option.price === 0
                                  ? "Included"
                                  : `+${formatPrice(option.price / 100)}`}
                              </span>
                            </RadioGroup.Description>
                          </RadioGroup.Option>
                        ))}
                      </div>
                    </RadioGroup>
                  ),
                )}

                <div>
                  <Label>Add-ons</Label>
                  <label className="mt-3 flex cursor-pointer items-center justify-between gap-3 rounded-lg border-2 border-zinc-200 bg-white px-6 py-4 shadow-sm">
                    <span className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={options.magsafeCharger}
                        onChange={(event) =>
                          setOptions((prev) => ({
                            ...prev,
                            magsafeCharger: event.target.checked,
                          }))
                        }
                        className="h-4 w-4 rounded border-zinc-300"
                      />
                      <span>
                        <span className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-900">
                            MagSafe charger
                          </span>
                          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-zinc-600">
                            Popular
                          </span>
                        </span>
                        <span className="block text-gray-500">
                          Wireless charger shipped with your case
                        </span>
                      </span>
                    </span>
                    <span className="font-medium text-gray-900">
                      +
                      {formatPrice(
                        PRODUCT_PRICES.accessories.magsafeCharger / 100,
                      )}
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>

        <div className="w-full bg-white px-8 py-4">
          <div className="mb-3 h-px w-full bg-zinc-200" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500">Total</span>
            <span className="font-medium whitespace-nowrap">
              {formatPrice(
                (BASE_PRICE +
                  options.finish.price +
                  options.material.price +
                  (options.magsafeCharger
                    ? PRODUCT_PRICES.accessories.magsafeCharger
                    : 0)) /
                  100,
              )}
            </span>
          </div>
          <Button
            isLoading={isPending}
            disabled={isPending}
            loadingText="Saving"
            onClick={() =>
              saveConfig({
                configId,
                color: selectedColor ? selectedColor.value : "custom",
                customColor: selectedColor ? null : options.color,
                finish: options.finish.value,
                material: options.material.value,
                model: options.model.value,
                magsafeCharger: options.magsafeCharger,
              })
            }
            className="mt-4 w-full"
          >
            Continue
            <ArrowRight className="ml-1.5 inline h-4 w-4" />
          </Button>
          <p className="mt-3 text-center text-xs text-zinc-500">
            Printed in 48 hours
          </p>
        </div>
      </div>
    </div>
  );
};

export default DesignConfigurator;
