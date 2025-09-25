import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import MomoButton from "./Button.vue";

describe("MomoButton", () => {
  // Props: type
  it("should have the correct type class", () => {
    const types = ["primary", "success", "warning", "danger", "info"] as const;
    types.forEach((type) => {
      const wrapper = mount(MomoButton, {
        props: { type },
      });
      expect(wrapper.classes()).toContain(`momo-button--${type}`);
    });
  });

  // Props: size
  it("should have the correct size class", () => {
    const sizes = ["large", "default", "small"] as const;
    sizes.forEach((size) => {
      const wrapper = mount(MomoButton, {
        props: { size },
      });
      expect(wrapper.classes()).toContain(`momo-button--${size}`);
    });
  });

  // Props: nativeType
  it("should set the correct native type attribute", () => {
    const nativeTypes = ["button", "submit", "reset"] as const;
    nativeTypes.forEach((nativeType) => {
      const wrapper = mount(MomoButton, {
        props: { nativeType: nativeType as any },
      });
      expect(wrapper.attributes("type")).toBe(nativeType);
    });
  });

  // Props: disabled
  it("should render with disabled attribute when disabled is true", () => {
    const wrapper = mount(MomoButton, {
      props: { disabled: true },
    });
    expect(wrapper.attributes("disabled")).toBe("");
    expect(wrapper.classes()).toContain("is-disabled");
  });

  // Props: loading
  it("should render with disabled attribute and loading class when loading is true", () => {
    const wrapper = mount(MomoButton, {
      props: { loading: true },
    });
    expect(wrapper.attributes("disabled")).toBe("");
    expect(wrapper.classes()).toContain("is-loading");
  });

  // Props: plain
  it("should render with plain class when plain is true", () => {
    const wrapper = mount(MomoButton, {
      props: { plain: true },
    });
    expect(wrapper.classes()).toContain("is-plain");
  });

  // Props: round
  it("should render with round class when round is true", () => {
    const wrapper = mount(MomoButton, {
      props: { round: true },
    });
    expect(wrapper.classes()).toContain("is-round");
  });

  // Props: circle
  it("should render with circle class when circle is true", () => {
    const wrapper = mount(MomoButton, {
      props: { circle: true },
    });
    expect(wrapper.classes()).toContain("is-circle");
  });

  // tag prop
  it("should render as the correct tag", () => {
    const wrapper = mount(MomoButton, {
      props: { tag: "a" },
    });
    expect(wrapper.element.tagName.toLowerCase()).toBe("a");
  });

  // click event
  it("should emit click event when clicked", async () => {
    const onClick = vi.fn();
    const wrapper = mount(MomoButton, {
      attrs: { onClick },
    });
    await wrapper.trigger("click");
    expect(onClick).toHaveBeenCalled();
  });

  // click event should not emit when disabled
  it("should not emit click event when disabled", async () => {
    const onClick = vi.fn();
    const wrapper = mount(MomoButton, {
      props: { disabled: true },
      attrs: { onClick },
    });
    await wrapper.trigger("click");
    expect(onClick).not.toHaveBeenCalled();
  });

  // Slot
  it("should render slot content", () => {
    const wrapper = mount(MomoButton, {
      slots: {
        default: "Hello Momo",
      },
    });
    expect(wrapper.text()).toBe("Hello Momo");
  });

  // 快照测试
  it("should match snapshot", () => {
    const wrapper = mount(MomoButton, {
      props: { type: "primary", size: "large", plain: true },
      slots: { default: "Snapshot" },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });
});
