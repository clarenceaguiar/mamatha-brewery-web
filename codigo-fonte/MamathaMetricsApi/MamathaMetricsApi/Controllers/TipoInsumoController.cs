using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MamathaMetricsApi.Controllers;

//[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class TipoInsumoController : ControllerBase
{

    private readonly TipoInsumoService _tipoInsumoService;
    public TipoInsumoController(TipoInsumoService tipoInsumoService)
    {
        _tipoInsumoService = tipoInsumoService;
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpGet]
    public async Task<List<TipoInsumoDto>> Get() =>
        await _tipoInsumoService.GetAsync();
    [Authorize(Roles = "Admin, Operacao")]
    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<TipoInsumoDto>> Get(string id)
    {
        var tipoInsumo = await _tipoInsumoService.GetAsync(id);
        if (tipoInsumo == null)
        {
            return NotFound();
        }
        return tipoInsumo;
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPost]
    public async Task<IActionResult> Post(TipoInsumoDto newTipoInsumo)
    {
        await _tipoInsumoService.CreateAsync(newTipoInsumo);
        return CreatedAtAction(nameof(Get), new { id = newTipoInsumo.Id }, newTipoInsumo);
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, TipoInsumoDto updatedTipoInsumo)
    {
        var tipoInsumo = await _tipoInsumoService.GetAsync(id);
        if (tipoInsumo == null)
            return NotFound();
        updatedTipoInsumo.Id = tipoInsumo.Id;
        await _tipoInsumoService.UpdateAsync(id, updatedTipoInsumo);
        return NoContent();
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var tipoInsumo = await _tipoInsumoService.GetAsync(id);
        if (tipoInsumo == null)
            return NotFound();
        await _tipoInsumoService.RemoveAsync(id);
        return NoContent();
    }

}
