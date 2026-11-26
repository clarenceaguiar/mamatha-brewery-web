using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MamathaMetricsApi.Controllers;

//[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class UnidadeInsumoController : ControllerBase
{

    private readonly UnidadeInsumoService _unidadeInsumoService;
    public UnidadeInsumoController(UnidadeInsumoService unidadeInsumoService)
    {
        _unidadeInsumoService = unidadeInsumoService;
    }
    [Authorize(Roles = "Vendas, Admin, Operacao")]
    [HttpGet]
    public async Task<List<UnidadeInsumoDto>> Get() =>
        await _unidadeInsumoService.GetAsync();
    [Authorize(Roles = "Vendas, Admin, Operacao")]
    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<UnidadeInsumoDto>> Get(string id)
    {
        var unidadeInsumo = await _unidadeInsumoService.GetAsync(id);
        if (unidadeInsumo == null)
        {
            return NotFound();
        }
        return unidadeInsumo;
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPost]
    public async Task<IActionResult> Post(UnidadeInsumoDto newUnidadeInsumo)
    {
        await _unidadeInsumoService.CreateAsync(newUnidadeInsumo);
        return CreatedAtAction(nameof(Get), new { id = newUnidadeInsumo.Id }, newUnidadeInsumo);
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, UnidadeInsumoDto updatedUnidadeInsumo)
    {
        var unidadeInsumo = await _unidadeInsumoService.GetAsync(id);
        if (unidadeInsumo == null)
            return NotFound();
        updatedUnidadeInsumo.Id = unidadeInsumo.Id;
        await _unidadeInsumoService.UpdateAsync(id, updatedUnidadeInsumo);
        return NoContent();
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var unidadeInsumo = await _unidadeInsumoService.GetAsync(id);
        if (unidadeInsumo == null)
            return NotFound();
        await _unidadeInsumoService.RemoveAsync(id);
        return NoContent();
    }

}
