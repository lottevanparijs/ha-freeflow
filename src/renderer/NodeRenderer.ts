import { html, TemplateResult } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';
import { NodeConfig, EntityConfig, HassEntity, CardDefaults } from '../types.js';

const DEFAULT_SIZE = 12;

function formatValue(state: string, config: EntityConfig, haEntity: HassEntity): string {
  if (state === 'unavailable' || state === 'unknown') return '--';
  const num = parseFloat(state);
  if (isNaN(num)) return state;
  const decimals = config.decimals ?? 0;
  const unit = config.unit ?? (haEntity.attributes['unit_of_measurement'] as string | undefined) ?? '';
  return `${num.toFixed(decimals)}${unit ? ' ' + unit : ''}`;
}

function resolveLabel(node: NodeConfig, hassStates: Record<string, HassEntity>): string {
  if (!node.label_entity) return node.label;
  const state = hassStates[node.label_entity]?.state;
  if (state && state !== 'unavailable' && state !== 'unknown') return state;
  return node.label;
}

function parseNumericState(hassStates: Record<string, HassEntity>, entityId: string): number | null {
  const raw = hassStates[entityId]?.state;
  if (raw === undefined || raw === 'unavailable' || raw === 'unknown') return null;
  const value = parseFloat(raw);
  return Number.isFinite(value) ? value : null;
}

function clamp(value: number, min: number = 0, max: number = 100): number {
  return Math.max(min, Math.min(max, value));
}

function resolveBorderBackground(
  node: NodeConfig,
  defaults: CardDefaults,
  hassStates: Record<string, HassEntity>
): string | null {
  const border = node.border;
  if (!border) return null;

  const staticColor = border.color ?? node.color ?? defaults.node_color ?? 'var(--divider-color, #e0e0e0)';
  const backgroundColor = border.background_color ?? 'var(--divider-color, #e0e0e0)';
  const startAngle = border.start_angle ?? -90;

  const sensorRanges = border.ranges?.filter((range) => range.entity);
  const sensorSegments = sensorRanges?.length
    ? sensorRanges
    : border.segments?.map((segment) => ({
        entity: segment.entity,
        color: segment.color,
        min: segment.min,
        max: segment.max,
      }));

  if (sensorSegments?.length) {
    const values = sensorSegments.map((segment) => {
      const value = parseNumericState(hassStates, segment.entity!);
      if (value === null) return 0;
      const min = segment.min ?? 0;
      const max = segment.max;
      if (max !== undefined) {
        if (max <= min) return 0;
        return Math.max(0, ((value - min) / (max - min)) * 100);
      }
      // No manual percentages or pre-calculated counts: use the absolute live
      // sensor value and normalize all segments against their live sum.
      return Math.abs(value - min);
    });
    const total = values.reduce((sum, value) => sum + value, 0);

    if (total <= 0) {
      return `conic-gradient(from ${startAngle}deg, ${backgroundColor} 0% 100%)`;
    }

    let offset = 0;
    const stops: string[] = [];
    sensorSegments.forEach((segment, index) => {
      const pct = (values[index] / total) * 100;
      if (pct > 0) {
        stops.push(`${segment.color} ${offset}% ${offset + pct}%`);
        offset += pct;
      }
    });
    if (offset < 100) stops.push(`${backgroundColor} ${offset}% 100%`);
    return `conic-gradient(from ${startAngle}deg, ${stops.join(', ')})`;
  }

  if (!border.entity) return null;

  const value = parseNumericState(hassStates, border.entity);
  if (value === null) {
    return `conic-gradient(from ${startAngle}deg, ${backgroundColor} 0% 100%)`;
  }

  const min = border.min ?? 0;
  const max = border.max ?? 100;
  if (max <= min) {
    return `conic-gradient(from ${startAngle}deg, ${backgroundColor} 0% 100%)`;
  }
  const pct = clamp(((value - min) / (max - min)) * 100);

  let color = staticColor;
  if (border.ranges) {
    const range = border.ranges.find((item) => value <= item.up_to);
    if (range) color = range.color;
  }

  return `conic-gradient(from ${startAngle}deg, ${color} 0% ${pct}%, ${backgroundColor} ${pct}% 100%)`;
}

export function renderNode(
  node: NodeConfig,
  hassStates: Record<string, HassEntity>,
  defaults: CardDefaults,
  onTap: (node: NodeConfig) => void,
  viewHeight: number = 100
): TemplateResult {
  const d = node.size ?? defaults.size ?? DEFAULT_SIZE;
  const showCircle = node.circle !== false;
  const borderColor = node.color ?? defaults.node_color ?? 'var(--divider-color, #e0e0e0)';
  const borderBackground = showCircle
    ? resolveBorderBackground(node, defaults, hassStates)
    : null;

  const allUnavailable = node.entities.every((e) => {
    const s = hassStates[e.entity]?.state;
    return s === 'unavailable' || s === 'unknown' || s === undefined;
  });

  if ((node.hide_if_unavailable ?? defaults.hide_if_unavailable ?? false) && allUnavailable) {
    return html``;
  }

  const topPct = (node.y / viewHeight) * 100;

  // Zero-size anchor at node coordinates — circle is centered on this point,
  // label floats below without shifting the circle center (= SVG flow endpoint).
  const anchorStyle = styleMap({
    position: 'absolute',
    left: `${node.x}%`,
    top: `${topPct}%`,
    width: '0',
    height: '0',
  });

  const iconSize = `${d * 0.30}cqw`;

  const circleStyle = styleMap({
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
    width: `${d}cqw`,
    height: `${d}cqw`,
    'border-radius': showCircle ? '50%' : '4px',
    border: showCircle && !borderBackground ? `${d * 0.05}cqw solid ${borderColor}` : 'none',
    background: borderBackground
      ? `linear-gradient(var(--card-background-color, #fff), var(--card-background-color, #fff)) padding-box, ${borderBackground} border-box`
      : showCircle
      ? 'var(--card-background-color, #fff)'
      : 'transparent',
    ...(borderBackground
      ? { 'border': `${d * 0.05}cqw solid transparent`, 'box-sizing': 'border-box' }
      : {}),
    'box-sizing': 'border-box',
    display: 'flex',
    'flex-direction': 'column',
    'align-items': 'center',
    'justify-content': 'center',
    cursor: 'pointer',
    'user-select': 'none',
    overflow: 'hidden',
    padding: `${d * 0.05}cqw`,
    gap: `${d * 0.02}cqw`,
  });

  // Wrapper div constrains the layout space to exactly iconSize×iconSize.
  // ha-icon is a Web Component that may ignore external width/height and fill
  // its flex parent — the wrapper with overflow:hidden prevents that.
  const iconWrapperStyle = styleMap({
    width: iconSize,
    height: iconSize,
    'flex-shrink': '0',
    display: 'flex',
    'align-items': 'center',
    'justify-content': 'center',
    overflow: 'hidden',
  });

  const iconStyle = styleMap({
    '--mdc-icon-size': iconSize,
    color: 'var(--primary-text-color)',
  });

  const sublabelStyle = styleMap({
    'font-size': `${d * 0.12}cqw`,
    color: 'var(--disabled-text-color)',
    'line-height': '1',
    'text-align': 'center',
    'white-space': 'nowrap',
  });

  const labelAbove = (node.label_position ?? 'below') === 'above';
  const labelStyle = styleMap({
    position: 'absolute',
    ...(labelAbove
      ? { top: `-${d * 0.55}cqw`, transform: 'translateX(-50%) translateY(-100%)' }
      : { top: `${d * 0.55}cqw`, transform: 'translateX(-50%)' }),
    'font-size': `${d * 0.14}cqw`,
    'font-weight': '400',
    color: 'var(--secondary-text-color)',
    'line-height': '1.2',
    'text-align': 'center',
    'white-space': 'nowrap',
    'pointer-events': 'none',
  });

  return html`
    <div style=${anchorStyle}>
      <div style=${circleStyle} @click=${() => onTap(node)}>
        ${node.icon
          ? html`<div style=${iconWrapperStyle}><ha-icon icon=${node.icon} style=${iconStyle}></ha-icon></div>`
          : node.image
          ? html`<div style=${iconWrapperStyle}><img src=${node.image} style="width:100%;height:100%;object-fit:contain;" /></div>`
          : html``}
        ${node.entities.map((entityConfig) => {
          const haEntity = hassStates[entityConfig.entity];
          const state = haEntity?.state ?? 'unavailable';
          const value = formatValue(state, entityConfig, haEntity ?? { state, attributes: {} });
          const entityValueStyle = styleMap({
            'font-size': `${d * 0.14 * (entityConfig.font_size ?? 1)}cqw`,
            color: 'var(--secondary-text-color)',
            'line-height': '1.1',
            'text-align': 'center',
            'white-space': 'nowrap',
          });
          return html`
            ${entityConfig.label ? html`<div style=${sublabelStyle}>${entityConfig.label}</div>` : html``}
            <div style=${entityValueStyle}>${value}</div>
          `;
        })}
      </div>
      <div style=${labelStyle}>${resolveLabel(node, hassStates)}</div>
    </div>
  `;
}
