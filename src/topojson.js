import { kyRaw, eyRaw, pyRaw } from './topoDataRaw.js'

function vy(t) {
  return t
}

function xy(t) {
  if (t == null) return vy
  var e, n, r = t.scale[0], i = t.scale[1], s = t.translate[0], o = t.translate[1]
  return function(l, a) {
    a || (e = n = 0)
    var u = 2, c = l.length, f = new Array(c)
    for (f[0] = (e += l[0]) * r + s, f[1] = (n += l[1]) * i + o; u < c; ) {
      f[u] = l[u]
      ++u
    }
    return f
  }
}

function wy(t, e) {
  for (var n, r = t.length, i = r - e; i < --r; ) {
    n = t[i]
    t[i++] = t[r]
    t[r] = n
  }
}

function Sy(t, e) {
  return typeof e == "string" && (e = t.objects[e]), e.type === "GeometryCollection" ? {
    type: "FeatureCollection",
    features: e.geometries.map(function(n) {
      return ed(t, n)
    })
  } : ed(t, e)
}

function ed(t, e) {
  var n = e.id, r = e.bbox, i = e.properties == null ? {} : e.properties, s = Ty(t, e)
  return n == null && r == null ? {
    type: "Feature",
    properties: i,
    geometry: s
  } : r == null ? {
    type: "Feature",
    id: n,
    properties: i,
    geometry: s
  } : {
    type: "Feature",
    id: n,
    bbox: r,
    properties: i,
    geometry: s
  }
}

function Ty(t, e) {
  var n = xy(t.transform), r = t.arcs
  function i(c, f) {
    f.length && f.pop()
    for (var d = r[c < 0 ? ~c : c], p = 0, y = d.length; p < y; ++p) {
      f.push(n(d[p], p))
    }
    c < 0 && wy(f, y)
  }
  function s(c) {
    return n(c)
  }
  function o(c) {
    for (var f = [], d = 0, p = c.length; d < p; ++d) {
      i(c[d], f)
    }
    return f.length < 2 && f.push(f[0]), f
  }
  function l(c) {
    for (var f = o(c); f.length < 4; ) {
      f.push(f[0])
    }
    return f
  }
  function a(c) {
    return c.map(l)
  }
  function u(c) {
    var f = c.type, d
    switch (f) {
      case "GeometryCollection":
        return {
          type: f,
          geometries: c.geometries.map(u)
        }
      case "Point":
        d = s(c.coordinates)
        break
      case "MultiPoint":
        d = c.coordinates.map(s)
        break
      case "LineString":
        d = o(c.arcs)
        break
      case "MultiLineString":
        d = c.arcs.map(o)
        break
      case "Polygon":
        d = a(c.arcs)
        break
      case "MultiPolygon":
        d = c.arcs.map(a)
        break
      default:
        return null
    }
    return {
      type: f,
      coordinates: d
    }
  }
  return u(e)
}

// Assemble the original TopoJSON object
const td = {
  objects: kyRaw,
  arcs: eyRaw,
  transform: pyRaw
}

// Decode countries list
export function getCountryRings() {
  const S = Sy(td, td.objects.countries)
  const rings = []
  for (const h of S.features) {
    const g = h.geometry
    if (g) {
      if (g.type === "Polygon") {
        for (const x of g.coordinates) {
          rings.push(x)
        }
      } else if (g.type === "MultiPolygon") {
        for (const x of g.coordinates) {
          for (const T of x) {
            rings.push(T)
          }
        }
      }
    }
  }
  return rings
}
