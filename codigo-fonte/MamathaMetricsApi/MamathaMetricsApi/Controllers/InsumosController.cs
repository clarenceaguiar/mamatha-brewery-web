using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MamathaMetricsApi.Controllers;

//[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class InsumosController : ControllerBase
{

    private readonly InsumosService _insumosService;
    public InsumosController(InsumosService insumosService)
    {
        _insumosService = insumosService;
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpGet]
    public async Task<List<InsumoDto>> Get() =>
        await _insumosService.GetAsync();
    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<InsumoDto>> Get(string id)
    {
        var insumo = await _insumosService.GetAsync(id);
        if (insumo == null)
        {
            return NotFound();
        }
        return insumo;
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPost]
    public async Task<IActionResult> Post(InsumoDto newInsumo)
    {
        await _insumosService.CreateAsync(newInsumo);
        return CreatedAtAction(nameof(Get), new { id = newInsumo.Id }, newInsumo);
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, InsumoDto updatedInsumo)
    {
        var insumo = await _insumosService.GetAsync(id);
        if (insumo == null)
            return NotFound();
        updatedInsumo.Id = insumo.Id;
        await _insumosService.UpdateAsync(id, updatedInsumo);
        return NoContent();
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var insumo = await _insumosService.GetAsync(id);
        if (insumo == null)
            return NotFound();
        await _insumosService.RemoveAsync(id);
        return NoContent();
    }

}